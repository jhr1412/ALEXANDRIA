# ALEXANDRIA AWS 배포 가이드

## 1. 로컬에서 서버 + DB 테스트하기
```bash
cd server
npm install
# DB 없이 정적 웹 확인 시:
npm start
# MariaDB 연결 시 환경 변수 설정:
# DB_HOST=localhost DB_USER=admin DB_PASSWORD=... DB_NAME=alexandria npm start
```
브라우저에서 `http://127.0.0.1:3000`으로 접속하면 ALEXANDRIA가 열립니다.

## 2. AWS 인프라 생성 (CloudFormation)
1. AWS 콘솔 → **CloudFormation** → **스택 생성**에서 `infra/aws-alexandria.yaml` 업로드
2. `DBPassword` 입력 후 생성 완료되면 **출력(Outputs)** 탭에서 `CloudFrontURL`, `ReleaseBucketName`, `RDSEndpoint` 확인

## 3. GitHub Actions 자동 배포 (OIDC)
1. AWS IAM에서 GitHub OIDC 공급자 및 배포 역할(`AWS_ROLE_ARN`) 생성
2. GitHub 저장소 **Settings → Secrets and variables → Actions → Variables**에 아래 값 등록:
   - `AWS_ROLE_ARN`: 생성한 IAM 역할 ARN
   - `RELEASE_BUCKET`: CloudFormation 출력의 `ReleaseBucketName`
   - `ASG_NAME`: EC2 Auto Scaling 그룹 이름
3. `main` 브랜치에 Push하면 문법 검사(`verify`) 후 자동으로 S3 업로드 및 서버 교체(`deploy`)가 진행됩니다.
