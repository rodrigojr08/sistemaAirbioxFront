pipeline {
    agent any

    parameters {
        string(name: 'SYSTEM_NAME', defaultValue: 'sistema-airbiox', description: 'Nome do sistema (ex: sistema-airbiox)')
        string(name: 'REPO_NAME', defaultValue: 'sistemaAirBioxFront', description: 'Nome do repositório no GitHub (sem o prefixo airbiox-frontend/)')
        string(name: 'BRANCH_NAME', defaultValue: 'main', description: 'Nome da branch (ex: main ou dev)')
    }

    environment {
        SERVER = "192.168.20.50"
        REMOTE_BASE = "/var/www/html/frontends"
        GITHUB_ORG = "airbiox-frontend"
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: "${params.BRANCH_NAME}",
                    url: "https://github.com/${GITHUB_ORG}/${params.REPO_NAME}.git",
                    credentialsId: 'github-airbiox-front'
            }
        }

        stage('Instalar dependências') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Build (com base-href dinâmico)') {
            steps {
                script {
                    sh "ionic build --prod -- --base-href \"/${params.SYSTEM_NAME}/\" --deploy-url \"/${params.SYSTEM_NAME}/\""
                }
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
                    def remotePath = "${REMOTE_BASE}/${params.SYSTEM_NAME}"

                    sh """
                    echo "==> Criando diretório remoto..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "sudo mkdir -p ${remotePath} && sudo chown -R airbiox:airbiox ${remotePath}"

                    echo "==> Enviando build..."
                    scp -r www/* airbiox@${SERVER}:${remotePath}/

                    echo "==> Criando/atualizando config Nginx..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} '
                        SYSTEM_NAME="${params.SYSTEM_NAME}"
                        CONF_FILE="/etc/nginx/sites-available/\${SYSTEM_NAME}.conf"
                        ENABLED_FILE="/etc/nginx/sites-enabled/\${SYSTEM_NAME}.conf"

                        sudo bash -c "cat > \$CONF_FILE" <<CONF
                        server {
                            listen 80;
                            server_name sistema.airbiox.com 192.168.20.50;

                            root /var/www/html/frontends;
                            index index.html;

                            location /${SYSTEM_NAME}/ {
                                try_files \$uri \$uri/ /${SYSTEM_NAME}/index.html;
                            }

                            location ~* ^/${SYSTEM_NAME}/.*[.](?:ico|css|js|gif|jpe?g|png|svg|webp|woff2?|ttf|map)\$ {
                                try_files \$uri =404;
                                expires 7d;
                                add_header Cache-Control "public, max-age=604800";
                            }

                            location = / {
                                return 302 /${SYSTEM_NAME}/;
                            }

                            access_log /var/log/nginx/${SYSTEM_NAME}_access.log;
                            error_log  /var/log/nginx/${SYSTEM_NAME}_error.log;
                        }
                        CONF
                        sudo ln -sf \\\$CONF_FILE \\\$ENABLED_FILE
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