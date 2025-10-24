pipeline {
    agent any

    tools {
        nodejs "node18"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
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
            when {
                branch 'main'
            }
            steps {
                script {
                    timeout(time: 2, unit: 'HOURS') {
                        input message: "Aprovar deploy para produção?", submitter: 'rodrigo'
                    }
                }
            }
        }

        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                script {
                    def appName = env.JOB_NAME.toLowerCase().replaceAll(/[^a-z0-9]/, '-')
                    sh """
                        ssh -o StrictHostKeyChecking=no airbiox@192.168.20.11 "sudo systemctl stop nginx"
                        scp -r www/ airbiox@192.168.20.11:/var/www/html/${appName}/
                        ssh airbiox@192.168.20.11 "sudo systemctl start nginx"
                    """
                }
            }
        }
    }

    post {
        success {
            echo "✅ Build e Deploy finalizados com sucesso!"
        }
        failure {
            echo "❌ Falha no processo!"
        }
    }
}
