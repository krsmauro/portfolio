#!/usr/bin/env bash
# One-time setup: lets GitHub Actions in krsmauro/portfolio deploy to
# Firebase Hosting, with no key file.
# Run it in Cloud Shell (console.cloud.google.com), signed in with the
# account that owns the Firebase project. Nothing runs on the Mac.
# Safe to run twice.
set -euo pipefail

PROJECT_ID="maurokraus-dc0f4"
REPO="krsmauro/portfolio"
# krsmauro's numeric GitHub ID. If the account is ever renamed or deleted,
# someone who takes the name can't deploy, because the ID differs.
REPO_OWNER_ID="321033387"
POOL="github"
PROVIDER="portfolio"
SA_NAME="github-deploy"

gcloud config set project "$PROJECT_ID"
PROJECT_NUMBER="$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)')"
SA="${SA_NAME}@${PROJECT_ID}.iam.gserviceaccount.com"

gcloud services enable iam.googleapis.com iamcredentials.googleapis.com \
  sts.googleapis.com firebasehosting.googleapis.com

gcloud iam service-accounts describe "$SA" >/dev/null 2>&1 ||
  gcloud iam service-accounts create "$SA_NAME" \
    --display-name="GitHub deploys of the portfolio"

gcloud iam workload-identity-pools describe "$POOL" --location=global >/dev/null 2>&1 ||
  gcloud iam workload-identity-pools create "$POOL" --location=global \
    --display-name="GitHub"

# Only pushes to main of this one repo can sign in.
gcloud iam workload-identity-pools providers describe "$PROVIDER" --location=global \
  --workload-identity-pool="$POOL" >/dev/null 2>&1 ||
  gcloud iam workload-identity-pools providers create-oidc "$PROVIDER" \
    --location=global --workload-identity-pool="$POOL" \
    --issuer-uri="https://token.actions.githubusercontent.com" \
    --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
    --attribute-condition="assertion.repository=='${REPO}' && assertion.repository_owner_id=='${REPO_OWNER_ID}' && assertion.ref=='refs/heads/main'"

gcloud iam service-accounts add-iam-policy-binding "$SA" --quiet \
  --role=roles/iam.workloadIdentityUser \
  --member="principalSet://iam.googleapis.com/projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/${POOL}/attribute.repository/${REPO}" \
  >/dev/null

for ROLE in roles/firebasehosting.admin roles/serviceusage.serviceUsageConsumer; do
  gcloud projects add-iam-policy-binding "$PROJECT_ID" --quiet --condition=None \
    --member="serviceAccount:${SA}" --role="$ROLE" >/dev/null
done

echo
echo "Done. Send these two lines back:"
echo "WIF_PROVIDER: projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/${POOL}/providers/${PROVIDER}"
echo "DEPLOY_SA: ${SA}"
