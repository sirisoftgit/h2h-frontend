pipeline {
    agent any

    tools {
        nodejs 'NodeJS v20.19.5 (LTS)'
    }

    /*environment {
        SONARQUBE_ENV = 'SonarQubeServer'
    }*/
    triggers {
        gitlab(
            triggerOnPush: true,
            triggerOnMergeRequest: true
        )
    }

    environment {
        PIPELINE_VERSION = "2.1.1"
        TAG = ""
        IMAGE_REPO = "happyhours.inbaac.com:8843/dbd-host-to-host/dbd-host-to-host-frontend"
        SONAR_SCANNER_HOME = "/opt/sonar-scanner"
        SONAR_PROJECT_KEY = "h2h-frontend-sonarqube"
        SONAR_HOST_URL = "http://172.26.195.8:9000/"
    }

    stages {
        stage('Install Dependencies') {
        when {
            expression {
                return env.GIT_BRANCH == 'origin/micro-service-dev' || env.GIT_BRANCH == 'origin/micro-service-uat'
            }
        }
            steps {
                sh 'node -v'
                sh 'npm -v'
                sh 'npm config set cache ./node-package-cache'
                sh 'npm ci --offline || npm ci'
            }
        }

        stage('Run Sonar Scanner') {
            steps {
                script {
                    withCredentials([string(credentialsId: 'sonarQube_FrontEnd_Token', variable: 'SONAR_TOKEN')]) {
                echo "Running Sonar Scanner..."
                sh """
                ${SONAR_SCANNER_HOME}/bin/sonar-scanner \
                    -Dsonar.projectKey=${SONAR_PROJECT_KEY} \
                    -Dsonar.sources=. \
                    -Dsonar.host.url=${SONAR_HOST_URL} \
                    -Dsonar.login=${SONAR_TOKEN}
                """
                    }
                    
                }
            }
        }

        stage('Build') {
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/micro-service-dev' || env.GIT_BRANCH == 'origin/micro-service-uat'
                }
            }
            steps {
                sh 'npm run build'
            }
        }

        stage('Load Docker Images') {
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/micro-service-dev' || env.GIT_BRANCH == 'origin/micro-service-uat'
                }
            }
            steps {
                sh """
                echo 'Loading offline Docker base images...'
                docker load -i ./docker-image/node-24-alpine.tar
                docker load -i ./docker-image/nginx-alpine.tar
                """
            }
        }

        stage('Build Docker Image') {
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/micro-service-dev' || env.GIT_BRANCH == 'origin/micro-service-uat'
                }
            }
            steps {
                script {
                    def ts = sh(script: "date +%Y%m%d-%H%M%S", returnStdout: true).trim()
                    TAG = env.BRANCH_NAME == 'dev' ? "build-${env.BUILD_NUMBER}-dev-${ts}" : "build-${env.BUILD_NUMBER}-uat-${ts}"
                    sh """
                        echo "Building Docker image with tag: ${TAG}"
                        docker build -t ldd-frontend-application:${TAG} .
                    """
                }
            }
        }

        stage('Trivy Image Scan') {
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/micro-service-dev' || env.GIT_BRANCH == 'origin/micro-service-uat'
                }
            }
            steps {
                script {
                    sh """
                        echo "Scanning Docker image with Trivy..."
                        trivy image --cache-dir ./trivy-db --skip-db-update --skip-java-db-update --offline-scan --format json -o trivy-report.json ldd-frontend-application:${TAG}
                    """
                }
                archiveArtifacts artifacts: 'trivy-report.json', fingerprint: true
            }
        }

        stage('Pushing Image'){
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/micro-service-dev' || env.GIT_BRANCH == 'origin/micro-service-uat'
                }
            }
            steps {
                script {
                    echo "Tagging and pushing Docker image to Harbor…"
                    def harborRegistry = "loma.app.baac.or.th"
                    def harborProject  = "h2h"
                    def imageName      = "ldd-frontend-application"
                    def fullImagePath  = "${harborRegistry}/${harborProject}/${imageName}:${TAG}"

                    withCredentials([usernamePassword(credentialsId: 'Harbor_For_H2H',
                                                usernameVariable: 'HARBOR_USERNAME',
                                                passwordVariable: 'HARBOR_PASSWORD')]){

                        sh """
                            echo "Logging into Harbor…"
                            echo \$HARBOR_PASSWORD | docker login ${harborRegistry} -u ${HARBOR_USERNAME} --password-stdin

                            echo "Tagging image…"
                            docker tag ${imageName}:${TAG} ${fullImagePath}

                            echo "Pushing image..."
                            docker push ${fullImagePath}

                            docker logout ${harborRegistry}
                        """
                    }
                }
            }
        }

        stage('Deploy to OpenShift for DEV') {
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/micro-service-dev'
                }
            }
            steps {
                script {
                    withCredentials([usernamePassword(credentialsId: 'OPENSHIFT_CRED',
                                                    usernameVariable: 'OC_USER',
                                                    passwordVariable: 'OC_PASS')]) {

                        sh """
                            oc login api.grok.ez.baac.or.th:6443 --username=\$OC_USER --password=\$OC_PASS --insecure-skip-tls-verify
                            oc project h2h

                            # Add or overwrite emptyDir volume สำหรับ nginx cache
                            oc set volume deployment/ldd-frontend-application \
                                --add --name=nginx-cache --type=emptyDir --mount-path=/var/cache/nginx --overwrite

                            # Patch Deployment: เพิ่ม fsGroup และเปลี่ยน port nginx โดยไม่แตะ image
                            oc patch deployment ldd-frontend-application --type=json -p='[
                            {
                                "op": "replace",
                                "path": "/spec/template/spec/containers/0/ports",
                                "value":[{"containerPort":8080}]
                            }
                            ]'

                            # Update image และ rollout
                            oc set image deployment/ldd-frontend-application container=loma.app.baac.or.th/h2h/ldd-frontend-application:${TAG}
                            oc rollout restart deployment/ldd-frontend-application
                            oc rollout status deployment/ldd-frontend-application
                        """
                    }
                }
            }
        }

        stage('Deploy to OpenShift for UAT') {
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/micro-service-uat'
                }
            }
            steps {
                script {
                    withCredentials([usernamePassword(credentialsId: 'OPENSHIFT_CRED',
                                                    usernameVariable: 'OC_USER',
                                                    passwordVariable: 'OC_PASS')]) {

                        sh """
                            oc login api.gemini.ez.baac.or.th:6443 --username=\$OC_USER --password=\$OC_PASS --insecure-skip-tls-verify
                            oc project h2h

                            # Add or overwrite emptyDir volume สำหรับ nginx cache
                            oc set volume deployment/ldd-frontend-application \
                                --add --name=nginx-cache --type=emptyDir --mount-path=/var/cache/nginx --overwrite

                            # Patch Deployment: เพิ่ม fsGroup และเปลี่ยน port nginx โดยไม่แตะ image
                            oc patch deployment ldd-frontend-application --type=json -p='[
                            {
                                "op": "replace",
                                "path": "/spec/template/spec/containers/0/ports",
                                "value":[{"containerPort":8080}]
                            }
                            ]'

                            # Update image และ rollout
                            oc set image deployment/ldd-frontend-application container=loma.app.baac.or.th/h2h/ldd-frontend-application:${TAG}
                            oc rollout restart deployment/ldd-frontend-application
                            oc rollout status deployment/ldd-frontend-application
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