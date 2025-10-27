stage('Deploy') {
    steps {
        script {
            def server = "192.168.1.10"
            def remoteBase = "/var/www/html/frontends"
            def systemName = "sistema-airbiox-front"
            def branchName = env.BRANCH_NAME ?: "main"
            def remotePath = "${remoteBase}/${systemName}/${branchName}"

            sh """
            echo "==> Criando diretório remoto (se não existir)..."
            ssh -o StrictHostKeyChecking=no airbiox@${server} "mkdir -p ${remotePath} && sudo chown -R airbiox:airbiox ${remotePath}"

            echo "==> Parando Nginx..."
            ssh -o StrictHostKeyChecking=no airbiox@${server} "sudo systemctl stop nginx || true"

            echo "==> Enviando arquivos..."
            scp -r www/* airbiox@${server}:${remotePath}/

            echo "==> Reiniciando Nginx..."
            ssh -o StrictHostKeyChecking=no airbiox@${server} "sudo systemctl start nginx"

            echo "==> Deploy concluído com sucesso em ${remotePath}"
            """
        }
    }
}