pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = credentials('53fd3ab8-d08a-4052-9913-d6c113cbe882')
    }

    stages {
        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    def imageName = "rdfordev/swe645-frontend:${env.BUILD_ID}"
                    sh "docker build -t ${imageName} ."
                }
            }
        }

        stage('Push Image to Docker Hub') {
            steps {
                script {
                    def imageName = "rdfordev/swe645-frontend:${env.BUILD_ID}"
                    sh "docker login -u ${DOCKERHUB_CREDENTIALS_USR} -p ${DOCKERHUB_CREDENTIALS_PSW}"
                    sh "docker push ${imageName}"
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    def imageName = "rdfordev/swe645-frontend:${env.BUILD_ID}"
                    sh "kubectl set image deployment/frontend frontend=${imageName} -n default"
                }
            }
        }
    }
}
