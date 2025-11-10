pipeline {
    agent any

    tools {
        nodejs 'NodeJS v24.10.0 (LTS)'
    }

    environment {
        SONARQUBE_ENV = 'SonarQube'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarQubeScanner'
                    withCredentials([string(credentialsId: 'SONAR_TOKEN', variable: 'SONAR_TOKEN')]) {
                        withSonarQubeEnv("${SONARQUBE_ENV}") {
                            sh """
                                echo "Running SonarQube Analysis..."
                                "${scannerHome}/bin/sonar-scanner" \
                                    -Dsonar.sources=src \
                                    -Dsonar.javascript.lcov.reportPaths=coverage/lcov.info \
                                    -Dsonar.login=${SONAR_TOKEN}
                            """
                        }
                    }
                }
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    sh '''
                        echo "Building Docker image..."
                        docker build -t h2h-app-frontend .
                    '''
                }
            }
        }

        stage('Docker Scout Scan') {
            steps {
                script {
                    sh '''
                        echo "Scanning local Docker image with Docker Scout..."
                        docker scout quickview h2h-app-frontend:latest
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    echo "Deploying container..."
                    docker stop h2h-app-frontend || true
                    docker rm h2h-app-frontend || true
                    docker run -d --name h2h-app-frontend -p 4080:80 h2h-app-frontend
                '''
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}