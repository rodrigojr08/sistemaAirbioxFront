pipeline {
  agent any

  parameters {
    string(name: 'SYSTEM_NAME',  defaultValue: 'sistema-airbiox',      description: 'Nome do sistema (ex: sistema-airbiox)')
    string(name: 'REPO_NAME',    defaultValue: 'sistemaAirBioxFront',  description: 'Repositório no GitHub (sem o prefixo airbiox-frontend/)')
    string(name: 'BRANCH_NAME',  defaultValue: 'main',                 description: 'Branch (ex: main ou dev)')
  }

  environment {
    SERVER      = "192.168.1.10"               // IP do servidor Nginx
    REMOTE_BASE = "/var/www/html/frontends"    // pasta PAI (não a da app)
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
        // Gera a app para ser servida em http://IP/${SYSTEM_NAME}/...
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

            echo "==> Enviando build com rsync (limpando arquivos antigos)…"
            rsync -az --delete --info=progress2 ./www/ airbiox@${SERVER}:${remotePath}/

            echo "==> Escrevendo vhost Nginx…"
            ssh -o StrictHostKeyChecking=no airbiox@${SERVER} '
              set -e
              SYSTEM_NAME="${params.SYSTEM_NAME}"
              SERVER_IP="${SERVER}"
              CONF_FILE="/etc/nginx/sites-available/\\${SYSTEM_NAME}.conf"
              ENABLED_FILE="/etc/nginx/sites-enabled/\\${SYSTEM_NAME}.conf"
              REMOTE_BASE="${REMOTE_BASE}"

              # Cria/atualiza o vhost SEM alias e com fallback SPA
              sudo bash -c "cat > \\${CONF_FILE}" <<CONF
server {
    listen 80;
    server_name \\${SERVER_IP} \\${SYSTEM_NAME}.local;

    # raiz aponta pro PAI; arquivos do app ficam em /\\${SYSTEM_NAME}
    root \\${REMOTE_BASE};
    index index.html;

    # SPA Angular/Ionic sob /\\${SYSTEM_NAME}/
    location /\\${SYSTEM_NAME}/ {
        try_files \\$uri \\$uri/ /\\${SYSTEM_NAME}/index.html;
    }

    # força barra final
    location = /\\${SYSTEM_NAME} {
        return 301 /\\${SYSTEM_NAME}/;
    }
}
CONF

              # habilita o site (idempotente)
              sudo ln -sf "\\${CONF_FILE}" "\\${ENABLED_FILE}"

              # opcional: manter o default habilitado; se quiser, descomente a linha abaixo para desabilitar
              # sudo rm -f /etc/nginx/sites-enabled/default || true

              echo "==> Testando e recarregando Nginx…"
              sudo nginx -t && sudo systemctl reload nginx
            '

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