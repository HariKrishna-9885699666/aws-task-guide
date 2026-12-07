export interface GlossaryEntry {
  term: string;
  definition: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  console: {
    term: "AWS Console",
    definition:
      "The AWS web interface where you manage cloud services visually in your browser.",
  },
  cli: {
    term: "AWS CLI",
    definition:
      "The AWS Command Line Interface (`aws` command) for managing AWS resources from your terminal.",
  },
  "least privilege": {
    term: "Least Privilege",
    definition:
      "Granting a user or role only the minimum permissions required to perform a specific task—never full admin unless needed.",
  },
  cleanup: {
    term: "Cleanup",
    definition:
      "Deleting resources you created during a task so they stop accruing charges and keep your account tidy.",
  },
  "free tier eligible": {
    term: "Free Tier Eligible",
    definition:
      "The AWS service includes a free usage allowance that this task stays within. Limits can change, so always check AWS pricing.",
  },
  placeholder: {
    term: "Placeholder",
    definition:
      "A value in angle brackets like <bucket-name> that you replace—or that the app fills automatically from Settings.",
  },
  bucket: {
    term: "S3 Bucket",
    definition:
      "A globally unique container in Amazon S3 that stores objects (files) and their metadata.",
  },
  arn: {
    term: "ARN (Amazon Resource Name)",
    definition:
      "A unique identifier for any AWS resource, formatted like arn:aws:service:region:account-id:resource.",
  },
  iam: {
    term: "IAM (Identity and Access Management)",
    definition:
      "The AWS service that controls who is authenticated (signed in) and authorized (has permissions) to use resources.",
  },
  policy: {
    term: "IAM Policy",
    definition:
      "A JSON document attached to a user, group, or role that defines which AWS actions are allowed or denied.",
  },
  role: {
    term: "IAM Role",
    definition:
      "An AWS identity with temporary credentials and permissions that services like Lambda can assume to act on your behalf.",
  },
  sandbox: {
    term: "SES Sandbox",
    definition:
      "Default safe mode in Amazon SES where you can only send emails to and from verified addresses, preventing accidental spam.",
  },
  queue: {
    term: "SQS Queue",
    definition:
      "A managed message buffer that decouples producers and consumers so systems can process work asynchronously.",
  },
  lambda: {
    term: "AWS Lambda",
    definition:
      "A serverless compute service that runs your code in response to events without provisioning or managing servers.",
  },
  cloudfront: {
    term: "Amazon CloudFront",
    definition:
      "AWS's global Content Delivery Network (CDN) that caches content at edge locations close to users with HTTPS.",
  },
  oac: {
    term: "Origin Access Control (OAC)",
    definition:
      "A CloudFront security feature that lets CloudFront read from a private S3 bucket without making the bucket public.",
  },
  region: {
    term: "AWS Region",
    definition:
      "A physical geographic location (such as ap-south-1 in Mumbai) containing isolated AWS data centers.",
  },
};
