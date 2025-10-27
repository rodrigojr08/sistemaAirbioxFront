pipeline {
    agent any

    parameters {
        string(name: 'SYSTEM_NAME', defaultValue: 'sistema-airbiox-front', description: 'Nome do sistema (ex: sistema-airbiox-front)')
        string(name: 'REPO_NAME', defaultValue: 'sistemaAirBioxFront', description: 'Nome do repositório no GitHub (sem o prefixo airbiox-frontend/)')
        string(name: 'BRANCH_NAME', defaultValue: 'main', description: 'Nome da branch (ex: main ou dev)')
    }

    environment {
        SERVER = "192.168.1.10"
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
                sh "ionic build --prod -- --base-href /${params.SYSTEM_NAME}/"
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
                    def remotePath = "${REMOTE_BASE}/${params.SYSTEM_NAME}/${params.BRANCH_NAME}"

                    sh """
                    echo "==> Criando diretório remoto (se não existir)..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "sudo mkdir -p ${remotePath} && sudo chown -R airbiox:airbiox ${remotePath}"

                    echo "==> Enviando arquivos compilados..."
                    scp -r www/* airbiox@${SERVER}:${remotePath}/

                    echo "==> Configurando Nginx automaticamente..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} '
                        CONF_FILE="/etc/nginx/sites-available/${params.SYSTEM_NAME}.conf"
                        ENABLED_FILE="/etc/nginx/sites-enabled/${params.SYSTEM_NAME}.conf"

                        if [ ! -f "\\$CONF_FILE" ]; then
                            echo "Criando nova configuração Nginx para ${params.SYSTEM_NAME}..."
                            sudo bash -c "cat > \\$CONF_FILE" <<CONF
server {
    listen 80;
    server_name ${params.SYSTEM_NAME}.local;

    root /var/www/html/frontends/${params.SYSTEM_NAME}/${params.BRANCH_NAME};
    index index.html;

    location /${params.SYSTEM_NAME}/ {
        alias /var/www/html/frontends/${params.SYSTEM_NAME}/${params.BRANCH_NAME}/;
        try_files \\$uri \\$uri/ /${params.SYSTEM_NAME}/index.html;
    }
}
CONF
                            sudo ln -sf \\$CONF_FILE \\$ENABLED_FILE
                        else
                            echo "Atualizando caminho existente no Nginx..."
                            sudo sed -i "s|root .*|root /var/www/html/frontends/${params.SYSTEM_NAME}/${params.BRANCH_NAME};|" \\$CONF_FILE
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