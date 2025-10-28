pipeline {
  agent any

  parameters {
    string(name: 'SYSTEM_NAME', defaultValue: 'sistema-airbiox',     description: 'Nome do sistema (ex: sistema-airbiox)')
    string(name: 'REPO_NAME',   defaultValue: 'sistemaAirBioxFront', description: 'Repositório no GitHub (sem o prefixo airbiox-frontend/)')
    string(name: 'BRANCH_NAME', defaultValue: 'main',                description: 'Branch (ex: main ou dev)')
  }

  environment {
    SERVER      = "192.168.1.10"
    REMOTE_BASE = "/var/www/html/frontends"   // raiz PAI
    GITHUB_ORG  = "airbiox-frontend"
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
          def remotePath = "${REMOTE_BASE}/${params.SYSTEM_NAME}"

          sh """
            set -e

            echo "==> Preparando diretório remoto…"
            ssh -o StrictHostKeyChecking=no airbiox@${SERVER} "sudo mkdir -p ${remotePath} && sudo chown -R airbiox:airbiox ${REMOTE_BASE}"

            echo "==> Enviando build com rsync…"
            rsync -az --delete --info=progress2 ./www/ airbiox@${SERVER}:${remotePath}/

            echo "==> Escrevendo vhost Nginx de forma idempotente…"
            ssh -o StrictHostKeyChecking=no airbiox@${SERVER} 'bash -s' <<'BASH'
set -e
SYSTEM_NAME="${params.SYSTEM_NAME}"
SERVER_IP="${SERVER}"
REMOTE_BASE="${REMOTE_BASE}"
CONF_FILE="/etc/nginx/sites-available/${params.SYSTEM_NAME}.conf"
ENABLED_FILE="/etc/nginx/sites-enabled/${params.SYSTEM_NAME}.conf"

sudo install -d -m 0755 /etc/nginx/sites-available /etc/nginx/sites-enabled

# Gera arquivo do vhost. O heredoc está com aspas para NÃO expandir \$ dentro do servidor.
sudo bash -c "cat > \"${CONF_FILE}\"" <<'CONF'
server {
    listen 80;
    server_name ${SERVER} ${params.SYSTEM_NAME}.local;

    # raiz aponta para a pasta PAI; a app vive em /${params.SYSTEM_NAME}
    root ${REMOTE_BASE};
    index index.html;

    # SPA Angular/Ionic sob /${params.SYSTEM_NAME}/ com fallback
    location /${params.SYSTEM_NAME}/ {
        try_files \$uri \$uri/ /${params.SYSTEM_NAME}/index.html;
    }

    # garante a barra final
    location = /${params.SYSTEM_NAME} {
        return 301 /${params.SYSTEM_NAME}/;
    }
}
CONF

# Habilita site
sudo ln -sf "${CONF_FILE}" "${ENABLED_FILE}"

# (Opcional) Desabilitar o 'default' se quiser que só seus vhosts respondam
# sudo rm -f /etc/nginx/sites-enabled/default || true

echo "==> Testando e recarregando Nginx…"
sudo nginx -t && sudo systemctl reload nginx
BASH

            echo "==> ✅ Deploy concluído em: http://${SERVER}/${params.SYSTEM_NAME}/"
          """
        }
      }
    }
  }

  post {
    success { echo "🚀 Deploy concluído com sucesso!" }
    failure { echo "❌ Falha no processo!" }
  }
}