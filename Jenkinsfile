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
                        docker build -t h2h-frontend-application .
                    '''
                }
            }
        }

        stage('Trivy Image Scan') {
            steps {
                sh '''
                    echo "Scanning Docker image with Trivy..."
                    trivy image --cache-dir ./trivy-db --skip-db-update --skip-java-db-update --offline-scan --format json -o trivy-report.json h2h-frontend-application:latest
                '''
                archiveArtifacts artifacts: 'trivy-report.json', fingerprint: true
            }
        }

        stage('Pushing Image'){
            steps {
                script {
                    echo "Tagging and pushing Docker image to Harbor…"
                    def harborRegistry = "loma.app.baac.or.th"
                    def harborProject  = "h2h"
                    def imageName      = "h2h-frontend-application"
                    def imageTag       = "latest"
                    def fullImagePath  = "${harborRegistry}/${harborProject}/${imageName}:${imageTag}"

                    withCredentials([usernamePassword(credentialsId: 'Harbor_For_H2H',
                                                usernameVariable: 'HARBOR_USERNAME',
                                                passwordVariable: 'HARBOR_PASSWORD')]){

                        sh """
                            echo "Logging into Harbor…"
                            echo \$HARBOR_PASSWORD | docker login ${harborRegistry} -u ${HARBOR_USERNAME} --password-stdin

                            echo "Tagging image…"
                            docker tag ${imageName}:${imageTag} ${fullImagePath}

                            echo "Pushing image..."
                            docker push ${fullImagePath}

                            docker logout ${harborRegistry}
                        """
                    }
                }
            }
        }

        stage('Deploy to OpenShift') {
            steps {
                script {
                    withCredentials([usernamePassword(credentialsId: 'OPENSHIFT_CRED',
                                                    usernameVariable: 'OC_USER',
                                                    passwordVariable: 'OC_PASS')]) {

                        sh """
                            oc login api.grok.ez.baac.or.th:6443 --username=\$OC_USER --password=\$OC_PASS --insecure-skip-tls-verify
                            oc project h2h-frontend-application

                            # Patch Deployment ให้มี emptyDir volume สำหรับ nginx cache
                            oc patch deployment h2h-frontend-application --patch '{
                            "spec": {
                                "template": {
                                "spec": {
                                    "containers": [
                                    {
                                        "name": "container",
                                        "volumeMounts": [
                                        {
                                            "name": "nginx-cache",
                                            "mountPath": "/var/cache/nginx"
                                        }
                                        ]
                                    }
                                    ],
                                    "volumes": [
                                    {
                                        "name": "nginx-cache",
                                        "emptyDir": {}
                                    }
                                    ]
                                }
                                }
                            }
                            }' --type=merge

                            # Update image และ rollout
                            oc set image deployment/h2h-frontend-application container=loma.app.baac.or.th/h2h/h2h-frontend-application:latest
                            oc rollout restart deployment/h2h-frontend-application
                            oc rollout status deployment/h2h-frontend-application
                        """
                    }
                }
            }
        }
    }

    post {
        always {
            sh 'npm cache clean --force'
            cleanWs()
        }
    }
}