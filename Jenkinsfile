pipeline {
    agent any

    tools {
        nodejs 'NodeJS v24.10.0 (LTS)'
    }

    environment {
        SONARQUBE_ENV = 'SonarQubeServer'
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
                    def scannerHome = tool 'SonarQube Scanner 7.2.0.5079'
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
                        docker build -t my-react-app .
                    '''
                }
            }
        }

        stage('Docker Scout Scan') {
            steps {
                script {
                    sh '''
                        echo "Scanning local Docker image with Docker Scout..."
                        docker scout quickview my-react-app:latest
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    echo "Deploying container..."
                    docker stop react-app || true
                    docker rm react-app || true
                    docker run -d --name react-app -p 4080:80 my-react-app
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