// Minimal S3-compatible helper used for Backblaze B2 (images archive) and Filebase (backups).
let sdk = null;
function client(endpoint, key, secret) {
  sdk = sdk || require('@aws-sdk/client-s3');
  const m = /s3[.-]([a-z0-9-]+)\.(backblazeb2|filebase)/.exec(endpoint) || [];
  return new sdk.S3Client({ endpoint, region: endpoint.includes('filebase') ? 'us-east-1' : (m[1] || 'us-east-1'), credentials: { accessKeyId: key, secretAccessKey: secret }, forcePathStyle: true, requestChecksumCalculation: 'WHEN_REQUIRED', responseChecksumValidation: 'WHEN_REQUIRED' });
}
async function put(c, bucket, key, body, type) { sdk = sdk || require('@aws-sdk/client-s3'); return c.send(new sdk.PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: type })); }
async function get(c, bucket, key) { sdk = sdk || require('@aws-sdk/client-s3'); return c.send(new sdk.GetObjectCommand({ Bucket: bucket, Key: key })); }
async function list(c, bucket, prefix) { sdk = sdk || require('@aws-sdk/client-s3'); return c.send(new sdk.ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, MaxKeys: 100 })); }
module.exports = { client, put, get, list };
