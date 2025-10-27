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
                git branch: "${BRANCH_NAME}",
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
                    def nginxConf = "/etc/nginx/sites-available/${SYSTEM_NAME}.conf"

                    sh """
                    echo "==> Criando diretório remoto (se não existir)..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "
                        sudo mkdir -p ${remotePath} &&
                        sudo chown -R airbiox:airbiox ${remotePath}
                    "

                    echo "==> Enviando build..."
                    scp -r www/* airbiox@${SERVER}:${remotePath}/

                    echo "==> Configurando Nginx automaticamente..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} '
                        if [ ! -f ${nginxConf} ]; then
                            echo "Criando nova configuração Nginx para ${SYSTEM_NAME}..."
                            sudo bash -c "cat > ${nginxConf}" <<CONF
server {
    listen 80;
    server_name ${SYSTEM_NAME}.local;

    root ${remotePath};
    index index.html;

    location / {
        try_files \$uri \$uri/ /index.html;
    }
}
CONF
                            sudo ln -sf ${nginxConf} /etc/nginx/sites-enabled/${SYSTEM_NAME}.conf
                        else
                            echo "Configuração Nginx já existente, atualizando caminho..."
                            sudo sed -i "s|root .*|root ${remotePath};|" ${nginxConf}
                        fi

                        sudo nginx -t && sudo systemctl reload nginx
                    '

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