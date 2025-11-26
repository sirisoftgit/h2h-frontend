pipeline {
    agent any

    tools {
        nodejs 'NodeJS v20.19.5 (LTS)'
    }

    /*environment {
        SONARQUBE_ENV = 'SonarQubeServer'
    }*/

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'node -v'
                sh 'npm -v'
                sh 'npm config set cache ./node-package-cache'
                sh 'npm install h2h-frontend-application-0.0.1.tgz --offline'
            }
        }

        /*stage('SonarQube Analysis') {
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
        }*/

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Load Docker Images') {
            steps {
                sh """
                echo 'Loading offline Docker base images...'
                docker load -i ./docker-image/node-24-alpine.tar
                docker load -i ./docker-image/nginx-alpine.tar
                """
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

        /*stage('Docker Scout Scan') {
            steps {
                script {
                    sh '''
                        echo "Scanning local Docker image with Docker Scout..."
                        docker scout quickview my-react-app:latest
                    '''
                }
            }
        }*/

        /*stage('Trivy Image Scan') {
            steps {
                sh '''
                    echo "Scanning Docker image with Trivy..."
                    trivy image -f json -o trivy-report.json --exit-code 1 --severity CRITICAL,HIGH my-react-app:latest

                    wget -q https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/html.tpl -O html.tpl
                    trivy image -f template --template "@html.tpl" -o trivy-report.html my-react-app:latest
                '''
                archiveArtifacts artifacts: 'trivy-report.json, trivy-report.html', fingerprint: true
            }
        }*/

        /*stage('Deploy') {
            steps {
                sh '''
                    echo "Deploying container..."
                    docker stop react-app || true
                    docker rm react-app || true
                    docker run -d --name react-app -p 4080:80 my-react-app
                '''
            }
        }*/
    }

    post {
        always {
            sh 'npm cache clean --force'
            cleanWs()
        }
    }
}