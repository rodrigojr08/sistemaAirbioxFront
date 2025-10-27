pipeline {
    agent any

    environment {
        SERVER = "192.168.1.10"
        REMOTE_BASE = "/var/www/html/frontends"
        SYSTEM_NAME = "sistema-airbiox-front"
        BRANCH_NAME = "main"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/airbiox-frontend/sistemaAirBioxFront.git',
                    credentialsId: 'github-airbiox-front'
            }
        }

        stage('Instalar dependências') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Build') {
            steps {
                sh 'ionic build --prod'
            }
        }

        stage('Verificação de qualidade') {
            steps {
                sh 'npm run lint || true'
            }
        }

        stage('Aprovação Manual') {
            steps {
                timeout(time: 2, unit: 'HOURS') {
                    input message: 'Aprovar deploy para produção?'
                }
            }
        }

        stage('Deploy') {
            steps {
                script {
                    def remotePath = "${REMOTE_BASE}/${SYSTEM_NAME}/${BRANCH_NAME}"
                    sh """
                    echo "==> Criando diretório remoto (se não existir)..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "mkdir -p ${remotePath} && sudo chown -R airbiox:airbiox ${remotePath}"

                    echo "==> Parando Nginx..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "sudo systemctl stop nginx || true"

                    echo "==> Enviando arquivos..."
                    scp -r www/* airbiox@${SERVER}:${remotePath}/

                    echo "==> Reiniciando Nginx..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "sudo systemctl start nginx"

                    echo "==> ✅ Deploy concluído com sucesso em ${remotePath}"
                    """
                }
            }
        }
    }

    post {
        success {
            echo "🚀 Deploy concluído com sucesso!"
        }
        failure {
            echo "❌ Falha no processo!"
        }
    }
}