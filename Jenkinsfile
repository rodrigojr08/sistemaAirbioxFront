pipeline {
    agent any

    environment {
        SERVER = "192.168.1.10"
        REMOTE_BASE = "/var/www/html/frontends"
        SYSTEM_NAME = "sistema-airbiox-front"   // 🔹 nome do sistema (pode trocar quando publicar outro)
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

        stage('Build (com base-href dinâmico)') {
            steps {
                // 🔹 Gera o build com caminho base ajustado automaticamente
                sh "ionic build --prod -- --base-href /${SYSTEM_NAME}/"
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
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "sudo mkdir -p ${remotePath} && sudo chown -R airbiox:airbiox ${remotePath}"

                    echo "==> Enviando arquivos compilados..."
                    scp -r www/* airbiox@${SERVER}:${remotePath}/

                    echo "==> Configurando Nginx automaticamente..."
                    ssh -o StrictHostKeyChecking=no airbiox@${SERVER} '
                        CONF_FILE="/etc/nginx/sites-available/${SYSTEM_NAME}.conf"
                        ENABLED_FILE="/etc/nginx/sites-enabled/${SYSTEM_NAME}.conf"

                        if [ ! -f "$CONF_FILE" ]; then
                            echo "Criando nova configuração Nginx para ${SYSTEM_NAME}..."
                            sudo bash -c "cat > $CONF_FILE" <<CONF
server {
    listen 80;
    server_name ${SYSTEM_NAME}.local;

    root /var/www/html/frontends/${SYSTEM_NAME}/${BRANCH_NAME};
    index index.html;

    location /${SYSTEM_NAME}/ {
        alias /var/www/html/frontends/${SYSTEM_NAME}/${BRANCH_NAME}/;
        try_files \$uri \$uri/ /${SYSTEM_NAME}/index.html;
    }
}
CONF
                            sudo ln -sf $CONF_FILE $ENABLED_FILE
                        else
                            echo "Atualizando caminho existente no Nginx..."
                            sudo sed -i "s|root .*|root /var/www/html/frontends/${SYSTEM_NAME}/${BRANCH_NAME};|" $CONF_FILE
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
