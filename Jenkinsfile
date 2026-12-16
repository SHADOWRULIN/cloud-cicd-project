pipeline {
    agent any

    environment {
        DOCKER_IMAGE   = "fahaz/cloud-cicd-app"
        CONTAINER_NAME = "cloud-cicd-live"
        APP_PORT       = "8090"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Automated Tests & Quality Gate') {
            steps {
                sh '''
                    docker run --rm -v "$WORKSPACE":/app -w /app node:20-alpine \
                    sh -c "npm install --no-audit --no-fund && npm test"
                '''
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'test-results/junit.xml'
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh """
                    docker build -t ${DOCKER_IMAGE}:${BUILD_NUMBER} -t ${DOCKER_IMAGE}:latest .
                """
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
                    sh """
                        docker push ${DOCKER_IMAGE}:${BUILD_NUMBER}
                        docker push ${DOCKER_IMAGE}:latest
                    """
                }
            }
        }

        stage('Deploy Live Container') {
            steps {
                sh """
                    docker rm -f ${CONTAINER_NAME} 2>/dev/null || true
                    docker run -d --name ${CONTAINER_NAME} --restart unless-stopped -p ${APP_PORT}:80 ${DOCKER_IMAGE}:latest
                """
            }
        }
    }

    post {
        success {
            echo "Deployment succeeded! Live React app at http://192.168.56.101:${APP_PORT}"
        }
        failure {
            echo "Pipeline blocked by Quality Gate or build error."
        }
    }
}
