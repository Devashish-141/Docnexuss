import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
    ChevronRight,
    Copy,
    Check,
    FileText,
    Code,
    Zap,
    Lock,
    Globe,
    FileOutput,
    AlertCircle,
    CheckCircle,
} from "lucide-react";

const sidebarItems = [
    {
        category: "Getting Started",
        items: [
            { id: "introduction", label: "Introduction" },
            { id: "authentication", label: "Authentication" },
            { id: "response-codes", label: "Response Codes" },
            { id: "sample-code", label: "Sample Code" },
        ],
    },
    {
        category: "Extraction",
        items: [
            { id: "ai-invoice-parser", label: "AI Invoice Parser" },
            { id: "document-parser", label: "Document Parser" },
            { id: "extract-attachment", label: "Extract Attachment" },
        ],
    },
    {
        category: "Editing",
        items: [
            { id: "pdf-add", label: "PDF Add" },
            { id: "pdf-search-replace", label: "PDF Search & Replace" },
            { id: "pdf-search-delete", label: "PDF Search & Delete" },
        ],
    },
    {
        category: "PDF Conversion",
        items: [
            { id: "pdf-to-csv", label: "PDF to CSV" },
            { id: "pdf-to-json", label: "PDF to JSON" },
            { id: "pdf-to-text", label: "PDF to Text" },
            { id: "pdf-to-excel", label: "PDF to Excel" },
            { id: "pdf-to-xml", label: "PDF to XML" },
            { id: "pdf-to-html", label: "PDF to HTML" },
            { id: "pdf-to-image", label: "PDF to Image" },
            { id: "pdf-from-url", label: "PDF from URL" },
            { id: "pdf-from-html", label: "PDF from HTML" },
        ],
    },
    {
        category: "Document Operations",
        items: [
            { id: "pdf-compress", label: "PDF Compress" },
            { id: "pdf-merge", label: "PDF Merge" },
            { id: "pdf-split", label: "PDF Split" },
            { id: "pdf-info", label: "PDF Info Reader" },
        ],
    },
    {
        category: "Integrations",
        items: [
            { id: "integrations-overview", label: "Overview" },
            { id: "integration-make", label: "Make" },
            { id: "integration-zapier", label: "Zapier" },
            { id: "integration-n8n", label: "n8n" },
            { id: "integration-power-automate", label: "Power Automate" },
            { id: "integration-google-apps", label: "Google Apps Script" },
            { id: "integration-salesforce", label: "Salesforce" },
            { id: "integration-other", label: "Other Platforms" },
        ],
    },
    {
        category: "Knowledge Base",
        items: [
            { id: "kb-overview", label: "Overview" },
            { id: "kb-general", label: "General" },
            { id: "kb-extract", label: "Extract" },
            { id: "kb-convert", label: "Convert" },
            { id: "kb-create-edit", label: "Create/Edit" },
            { id: "kb-manage", label: "Manage" },
            { id: "kb-security", label: "Security" },
            { id: "kb-encryption", label: "User-Controlled Encryption" },
        ],
    },
    {
        category: "API Tester",
        items: [
            { id: "api-tester-overview", label: "Overview" },
            { id: "api-tester-getting-started", label: "Getting Started" },
            { id: "api-tester-usage", label: "Credit Usage" },
            { id: "api-tester-async", label: "Async Mode" },
        ],
    },
];

const codeExamples = {
    introduction: `// Welcome to DocuNexus API Documentation
// Base URL: https://api.DocuNexus/v1

// DocuNexus provides a comprehensive REST API for:
// - Document extraction and parsing
// - PDF conversion and manipulation
// - AI-powered invoice processing
// - Barcode generation and reading
// - OCR and data extraction

// All requests require authentication via API key
fetch('https://api.DocuNexus/v1/endpoint', {
  headers: {
    'x-api-key': 'your_api_key_here',
    'Content-Type': 'application/json'
  }
})`,

    authentication: `// Authenticating Your API Request
// All API requests require a valid API key

// Include your API key in the request header:
const headers = {
  'x-api-key': 'sample@sample.com_123a4b567c890d123e456f789g01',
  'Content-Type': 'application/json'
};

// You can get your API key from DocuNexus Dashboard
// Visit: https://app.DocuNexus/

// Example: Verify your authentication
const response = await fetch(
  'https://api.DocuNexus/v1/account/balance',
  { headers }
);

const data = await response.json();
// Response includes your account balance and credits`,

    "response-codes": `// Response Codes Reference

// Success Codes
200 - OK - Request succeeded
204 - No Content - Request succeeded, no content to return

// Client Error Codes
400 - Bad Request - Invalid request parameters
401 - Unauthorized - Invalid or missing API key
402 - Payment Required - Insufficient credits
403 - Forbidden - Access denied
404 - Not Found - Resource not found
408 - Request Timeout - Request took too long
414 - URI Too Long - Request URL exceeds limit
415 - Unsupported Media Type - Invalid file format
429 - Too Many Requests - Rate limit exceeded

// DocuNexus Specific Error Codes
441 - Invalid or expired URL
442 - File download failed
443 - Invalid file format or corrupted file
444 - Permission denied (use profiles: {CheckPermissions: false})
445 - Async job failed - check /job/check endpoint
446 - Invalid page range specified
447 - Source file is empty
448 - Source file is password protected
449 - Invalid PDF structure (use /pdf/info to verify)
450 - OCR processing failed
452 - Invalid template for document parser
454 - Barcode not found in document
455 - No text found in specified area
456 - Invalid coordinates specified
457 - Invalid color format
466 - Output file generation failed
490 - Metadata extraction failed

// Server Error Codes
500 - Internal Server Error
501 - Not Implemented
502 - Bad Gateway
503 - Service Unavailable
504 - Gateway Timeout
505 - HTTP Version Not Supported`,

    "sample-code": `// Sample Code - PDF to CSV Conversion
// JavaScript Example

var data = {
  "url": "https://pdfco-test-files.s3.us-west-2.amazonaws.com/pdf-to-csv/sample.pdf",
  "lang": "eng",
  "inline": true,
  "pages": "0-",
  "async": false,
  "name": "result.csv"
}

fetch('https://api.DocuNexus/v1/pdf/convert/to/csv', {
  method: 'POST',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'x-api-key': 'sample@sample.com_123a4b567c890d123e456f789g01'
  },
  body: JSON.stringify(data)
})
.then(response => response.json())
.then(response => console.log(JSON.stringify(response)))

// CURL Example
curl --location --request POST 'https://api.DocuNexus/v1/pdf/convert/to/csv' \\
--header 'Content-Type: application/json' \\
--header 'x-api-key: sample@sample.com_123a4b567c890d123e456f789g01' \\
--data-raw '{
  "url": "https://pdfco-test-files.s3.us-west-2.amazonaws.com/pdf-to-csv/sample.pdf",
  "lang": "eng",
  "inline": true,
  "pages": "0-",
  "async": false,
  "name": "result.csv"
}'`,

    "ai-invoice-parser": `// POST /ai-invoice-parser
// AI-powered invoice data extraction

// Endpoint
POST https://api.DocuNexus/v1/ai-invoice-parser

// Request Body
{
  "url": "https://example.com/invoice.pdf",
  "customField": "storeNumber, deliveryDate",
  "async": true,
  "callback": "https://your-app.com/webhook"
}

// Key Features:
// - Advanced AI for structured data extraction
// - Works with any invoice layout
// - Extracts vendor, customer, line items, totals
// - Custom field support
// - Multi-language support

// Response
{
  "status": "success",
  "message": "Job queued successfully",
  "jobId": "abc123def456",
  "pageCount": 2,
  "credits": 10,
  "remainingCredits": 990,
  "duration": 1250
}

// Poll for results using jobId
GET https://api.DocuNexus/v1/job/check?jobid=abc123def456

// Final Response includes structured invoice data:
// - vendor (name, address, tax_id, contact info)
// - customer (billTo, shipTo, contact info)
// - invoice (number, date, due_date, po_number)
// - paymentDetails (terms, banking info)
// - lineItems (description, quantity, price, total)
// - others (subtotal, tax, total, currency, notes)`,

    "document-parser": `// Document Parser
// Template-based data extraction from any document type

POST https://api.DocuNexus/v1/documentparser/parse

// Request Body
{
  "url": "https://example.com/document.pdf",
  "templateId": "your-template-id",
  "async": false
}

// Features:
// - Create custom extraction templates
// - Extract specific fields by position or pattern
// - Support for forms, receipts, contracts, etc.
// - Regex and position-based extraction
// - Table data extraction

// Visit DocuNexus dashboard to create templates`,

    "extract-attachment": `// PDF Extract Attachments
// Extract embedded files from PDF documents

POST https://api.DocuNexus/v1/pdf/extract/attachments

// Request Body
{
  "url": "https://example.com/document-with-attachments.pdf",
  "async": false
}

// Response
{
  "error": false,
  "status": 200,
  "attachments": [
    {
      "name": "attached-file.xlsx",
      "url": "https://pdf-temp-files.s3.amazonaws.com/...",
      "size": 45678
    }
  ]
}`,

    "pdf-add": `// POST /v1/pdf/edit/add
// Add text, images, forms, and other elements to PDF

POST https://api.DocuNexus/v1/pdf/edit/add

// Request Body - Add Text
{
  "url": "https://example.com/document.pdf",
  "annotations": [
    {
      "text": "APPROVED",
      "x": 100,
      "y": 200,
      "size": 24,
      "pages": "0",
      "color": "#FF0000",
      "fontName": "Arial",
      "fontBold": true,
      "type": "Text"
    }
  ]
}

// Add Images
{
  "url": "https://example.com/document.pdf",
  "images": [
    {
      "url": "https://example.com/logo.png",
      "x": 50,
      "y": 50,
      "width": 100,
      "height": 100,
      "pages": "0-",
      "keepAspectRatio": true
    }
  ]
}

// Fill PDF Forms
{
  "url": "https://example.com/form.pdf",
  "fields": [
    {
      "fieldName": "firstName",
      "text": "John",
      "pages": "0"
    },
    {
      "fieldName": "email",
      "text": "john@example.com",
      "pages": "0"
    }
  ]
}

// Available Fonts:
// Standard: Arial, Times, Courier, Helvetica, Symbol
// Asian: SimSun, MingLiU, MS Gothic (Japanese)
// Hebrew: David, Miriam, Narkisim
// Arabic: Simplified Arabic, Traditional Arabic`,

    "pdf-search-replace": `// PDF Search Text and Replace
// Find and replace text in PDF documents

POST https://api.DocuNexus/v1/pdf/edit/replace-text

{
  "url": "https://example.com/document.pdf",
  "searchString": "OLD TEXT",
  "replaceString": "NEW TEXT",
  "caseSensitive": false,
  "regex": false,
  "pages": "0-"
}`,

    "pdf-search-delete": `// PDF Search and Delete Text
// Remove specific text from PDF documents

POST https://api.DocuNexus/v1/pdf/edit/delete-text

{
  "url": "https://example.com/document.pdf",
  "searchString": "CONFIDENTIAL",
  "caseSensitive": true,
  "pages": "0-"
}`,

    "pdf-to-csv": `// POST /v1/pdf/convert/to/csv
// Convert PDF to CSV with layout preservation

POST https://api.DocuNexus/v1/pdf/convert/to/csv

// Request Body
{
  "url": "https://example.com/table-data.pdf",
  "lang": "eng",
  "inline": true,
  "pages": "0-",
  "async": false,
  "name": "output.csv",
  "lineGrouping": 1
}

// Key Attributes:
// - url: Source PDF file URL
// - lang: Language code (eng, deu, fra, etc.)
// - pages: Page range (e.g., "0-2" or "1,3,5")
// - lineGrouping: 1 (None), 2 (Group by rows), 3 (Group by columns)
// - unwrap: Unwrap text into single line
// - rect: Extract specific area "{x} {y} {width} {height}"
// - OCRMode: Auto, TextFromPDFOnly, OCROnly
// - OCRResolution: 72-1200 DPI (default: 300)
// - ColumnDetectionMode: Advanced column detection

// Column Detection Modes:
// - DetectNewColumnBySpacesRatio: 1.2 (default)
// - AutoAlignColumnsToHeader: true
// - ConsiderFontSizes: false
// - ConsiderFontColors: false

// Response
{
  "error": false,
  "status": 200,
  "url": "https://pdf-temp-files.s3.amazonaws.com/.../result.csv",
  "pageCount": 1,
  "credits": 3,
  "duration": 850
}`,

    "pdf-to-json": `// PDF to JSON Conversion
// Convert PDF to structured JSON format

POST https://api.DocuNexus/v1/pdf/convert/to/json

{
  "url": "https://example.com/document.pdf",
  "pages": "0-",
  "inline": true
}`,

    "pdf-to-text": `// PDF to Text Conversion
// Extract plain text from PDF documents

POST https://api.DocuNexus/v1/pdf/convert/to/text

{
  "url": "https://example.com/document.pdf",
  "pages": "0-",
  "lang": "eng",
  "OCRMode": "Auto"
}`,

    "pdf-to-excel": `// PDF to Excel Conversion
// Convert PDF tables to Excel spreadsheets

POST https://api.DocuNexus/v1/pdf/convert/to/xlsx

{
  "url": "https://example.com/table.pdf",
  "pages": "0-",
  "inline": true,
  "unwrap": false
}`,

    "pdf-to-xml": `// PDF to XML Conversion
// Convert PDF to XML format

POST https://api.DocuNexus/v1/pdf/convert/to/xml

{
  "url": "https://example.com/document.pdf",
  "pages": "0-"
}`,

    "pdf-to-html": `// PDF to HTML Conversion
// Convert PDF to HTML with layout preservation

POST https://api.DocuNexus/v1/pdf/convert/to/html

{
  "url": "https://example.com/document.pdf",
  "pages": "0-",
  "inline": true,
  "simple": false
}`,

    "pdf-to-image": `// PDF to Image Conversion
// Convert PDF pages to PNG/JPG images

POST https://api.DocuNexus/v1/pdf/convert/to/png

{
  "url": "https://example.com/document.pdf",
  "pages": "0-",
  "async": false
}`,

    "pdf-from-url": `// PDF from URL
// Convert web pages to PDF

POST https://api.DocuNexus/v1/pdf/convert/from/url

{
  "url": "https://example.com",
  "async": false,
  "margins": "10mm 10mm 10mm 10mm",
  "paperSize": "Letter",
  "orientation": "Portrait",
  "printBackground": true,
  "header": "<div style='text-align:center'>Header Text</div>",
  "footer": "<div style='text-align:center'>Page {{page}} of {{pages}}</div>"
}`,

    "pdf-from-html": `// PDF from HTML
// Generate PDF from HTML content

POST https://api.DocuNexus/v1/pdf/convert/from/html

{
  "html": "<html><body><h1>Hello World</h1></body></html>",
  "async": false,
  "margins": "10mm",
  "paperSize": "A4",
  "orientation": "Portrait",
  "printBackground": true
}`,

    "pdf-compress": `// POST /v2/pdf/compress
// Compress PDF files to reduce size

POST https://api.DocuNexus/v2/pdf/compress

// Request Body
{
  "url": "https://example.com/large-file.pdf",
  "async": false
}

// Features:
// - Reduces file size significantly
// - Optimizes images and embedded content
// - Maintains document quality
// - Fast processing

// Response
{
  "error": false,
  "status": 200,
  "url": "https://pdf-temp-files.s3.amazonaws.com/.../compressed.pdf",
  "originalSize": 5242880,
  "compressedSize": 1048576,
  "compressionRatio": "80%",
  "credits": 5,
  "duration": 1200
}`,

    "pdf-merge": `// PDF Merge
// Combine multiple PDF files into one

POST https://api.DocuNexus/v1/pdf/merge

{
  "url": "https://example.com/doc1.pdf, https://example.com/doc2.pdf",
  "async": false,
  "inline": true
}

// Advanced: Merge specific pages
{
  "url": "https://example.com/doc1.pdf, https://example.com/doc2.pdf",
  "pages": "0-2, 5-7",
  "async": false
}`,

    "pdf-split": `// PDF Split
// Split PDF into multiple files

// Split by pages
POST https://api.DocuNexus/v1/pdf/split

{
  "url": "https://example.com/document.pdf",
  "pages": "0, 1-3, 5",
  "async": false
}

// Split into separate pages
{
  "url": "https://example.com/document.pdf",
  "async": false
}`,

    "pdf-info": `// PDF Info Reader
// Get PDF document information and metadata

POST https://api.DocuNexus/v1/pdf/info

{
  "url": "https://example.com/document.pdf"
}

// Response
{
  "error": false,
  "status": 200,
  "info": {
    "pageCount": 10,
    "author": "John Doe",
    "title": "Sample Document",
    "subject": "Test",
    "keywords": "pdf, document",
    "creator": "Adobe Acrobat",
    "producer": "Adobe PDF Library",
    "creationDate": "2024-01-15T10:30:00Z",
    "modificationDate": "2024-01-16T14:20:00Z",
    "encrypted": false,
    "fileSize": 245678
  }
}`,

    // Integrations sections
    "integrations-overview": `// DocuNexus Integrations
// Connect with popular automation platforms

// Available Platforms:
// - Make (Visual workflow automation)
// - Zapier (No-code automation)  
// - n8n (Self-hosted workflows)
// - Microsoft Power Automate
// - Google Apps Script
// - Salesforce
// - Pabbly Connect, Airtable, SharePoint

// All use DocuNexus API  with your API key
// Get started at: https://app.DocuNexus/`,

    "integration-make": `// Make Integration (make.com)

// How to Connect:
// 1. Login to DocuNexus (https://app.DocuNexus/)
// 2. Copy your API key
// 3. In Make, add DocuNexus module
// 4. Enter API key in connection dialog
// 5. Start building scenarios!

// Features:
// - Visual drag-and-drop builder
// - Real-time execution
// - Error handling
// - Connect with 1000+ apps

// Visit: https://www.make.com/en/integrations/pdfco`,

    "integration-zapier": `// Zapier Integration

// Connect DocuNexus with 5000+ apps
// 1. Sign up at https://app.DocuNexus/
// 2. Get API key from dashboard
// 3. In Zapier, search for DocuNexus
// 4. Connect with API key
// 5. Create Zaps!

// Example Zap:
// Trigger: New Google Drive file
// Action: DocuNexus Convert to CSV
// Action: Add to Google Sheets

// Visit: https://zapier.com/apps/pdfco/integrations`,

    "integration-n8n": `// n8n Integration

// Self-hosted workflow automation
// 1. Install n8n
// 2. Add DocuNexus node
// 3. Configure with API key
// 4. Build workflows!

// Visit: https://n8n.io/integrations/pdf-co/`,

    "integration-power-automate": `// Microsoft Power Automate

// Enterprise automation platform
// Connect via Power Automate connector
// Integrate with Office 365, SharePoint, Azure

// Visit Microsoft AppSource for connector`,

    "integration-google-apps": `// Google Apps Script

const API_KEY = 'your_api_key';
const API_BASE = 'https://api.DocuNexus/v1';

// Example: Process Gmail attachments
function processPDFAttachment(fileId) {
  // Convert PDF to text
  const response = UrlFetchApp.fetch(
    API_BASE + '/pdf/convert/to/text',
    {
      method: 'POST',
      headers: { 
        'x-api-key': API_KEY,
        'Content-Type': 'application/json'
      },
      payload: JSON.stringify({
        url: DriveApp.getFileById(fileId).getDownloadUrl()
      })
    }
  );
  return JSON.parse(response);
}`,

    "integration-salesforce": `// Salesforce Integration

// Install from AppExchange
// Automate invoice processing
// Sync document data to CRM

// Example Apex code available in docs`,

    "integration-other": `// Other Integrations

// Pabbly Connect - Affordable automation
// Airtable - Database workflows  
// SharePoint - Document management

// Custom API Integration:
const response = await fetch('https://api.DocuNexus/v1/endpoint', {
  method: 'POST',
  headers: {
    'x-api-key': 'your_key',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({/* params */})
});`,

    // Knowledge Base
    "kb-overview": `// Knowledge Base
// Frequently asked questions and guides

// Categories:
// - General: Common tips
// - Extract: Data extraction
// - Convert: Format conversion
// - Create/Edit: PDF modification
// - Manage: File management
// - Security: Data protection

// Visit: https://apidocs.DocuNexus/knowledgebase`,

    "kb-general": `// General FAQ

// Custom Fonts
// Upload TTF/OTF fonts via File Upload API
// Reference in fontName parameter

// Output File Access
// Files expire after 60 minutes (default)
// Extend with expiration parameter (max 1440 min)
// For permanent storage, download and re-upload

// Async Mode
// Use async=true for:
// - Large files (>10MB)
// - Long operations
// - Batch processing

{
  "url": "file.pdf",
  "async": true,
  "callback": "https://your-webhook-url"
}`,

    "kb-extract": `// Extraction FAQ

// Document Parser Templates
// Create in DocuNexus Dashboard:
// 1. Upload sample document
// 2. Draw field boundaries
// 3. Name fields
// 4. Test and save
// 5. Use templateId in API

// OCR Optimization
// - Use 300+ DPI resolution
// - Good contrast and lighting
// - Specify correct language
// - Use preprocessing filters`,

    "kb-convert": `// Conversion FAQ

// PDF to CSV Best Practices
{
  "url": "table.pdf",
  "profiles": "ColumnDetectionMode=1,AutoAlignColumnsToHeader=true"
}

// Language Support
// 100+ languages including:
// eng, spa, fra, deu, chi_sim, jpn, ara
// Multiple: "eng+spa+fra"`,

    "kb-create-edit": `// Create/Edit FAQ

// Adding Elements to PDF
// Use /v1/pdf/edit/add endpoint
// Add text, images, forms, watermarks
// Multiple fonts supported

// Form Filling
// Fill existing PDF forms programmatically
// Supports text fields, checkboxes, radio buttons`,

    "kb-manage": `// Management FAQ

// File Upload Options
// 1. Direct URLs
// 2. DocuNexus storage
// 3. Base64 content
// 4. File Upload API

// Job Status Checking
GET /v1/job/check?jobid=YOUR_JOB_ID

// Response statuses:
// - working: Processing
// - success: Complete
// - error: Failed`,

    "kb-security": `// Security FAQ

// API Key Protection
// - Never expose in client code
// - Use environment variables
// - Rotate regularly
// - Different keys for dev/prod

// Data Privacy
// - SSL/TLS encryption
// - Auto-delete temporary files
// - No permanent storage
// - SOC 2 & GDPR compliant`,

    "kb-encryption": `// User-Controlled Encryption

// Encrypt before upload, decrypt after download
// Supported: AES128, AES192, AES256

{
  "url": "file.pdf",
  "DataEncryptionAlgorithm": "AES256",
  "DataEncryptionKey": "base64-key",
  "DataEncryptionIV": "base64-iv"
}

// Zero-knowledge architecture
// Full encryption lifecycle control`,

    // API Tester
    "api-tester-overview": `// API Tester

// Interactive testing tool
// - Test endpoints without coding
// - See real responses
// - Estimate credits
// - Generate code samples

// Access at:
// https://apidocs.DocuNexus/api-tester

// Perfect for:
// - Learning API capabilities
// - Testing before integration
// - Troubleshooting
// - Cost estimation`,

    "api-tester-getting-started": `// Getting Started

// Step 1: Get API Key
// Login: https://app.DocuNexus/login
// Get 10,000 free credits

// Step 2: Choose Endpoint
// Browse available operations

// Step 3: Configure Parameters
// Fill required fields

// Step 4: Send Request
// View response and results

// Response Codes:
// 200 - Success
// 400 - Bad Request
// 401 - Unauthorized
// 402 - Insufficient Credits`,

    "api-tester-usage": `// Credit Usage

// Cost Factors:
// - Operation type
// - File size
// - Page count
// - Processing complexity

// Approximate Costs:
// Simple: 1-5 credits
// Medium: 5-15 credits
// Complex: 15-50+ credits

// Use Credits Calculator:
// https://app.DocuNexus/subscriptions#credits-calculator`,

    "api-tester-async": `// Async Mode Testing

// Submit with async=true
{
  "url": "large.pdf",
  "async": true,
  "callback": "https://webhook-url"
}

// Get jobId in response
{
  "status": "working",
  "jobId": "abc123"
}

// Poll for status
GET /v1/job/check?jobid=abc123

// Wait for success status
{
  "status": "success",
  "url": "output-url"
}`
};

const docContent: Record<string, { title: string; description: string; endpoint?: string }> = {
    introduction: {
        title: "Welcome to DocuNexus API Documentation",
        description:
            "Your all-in-one guide to automate PDF, documents, and data extraction with APIs and integrations. DocuNexus Web API is a RESTful API that provides features like parsing invoices, data extraction, PDF manipulation, conversion, and more.",
    },
    authentication: {
        title: "Authenticating Your API Request",
        description:
            "All API requests require authentication using an API key. Include your API key in the 'x-api-key' header for every request. You can generate and manage your API keys from the DocuNexus Dashboard at https://app.DocuNexus/",
    },
    "response-codes": {
        title: "Response Codes",
        description:
            "DocuNexus API uses standard HTTP response codes to indicate the success or failure of requests. Codes in the 2xx range indicate success, 4xx indicate client errors, and 5xx indicate server errors. DocuNexus also uses custom error codes (441-490) for specific error conditions.",
    },
    "sample-code": {
        title: "Sample Code",
        description:
            "Get started quickly with these sample code examples. DocuNexus provides pre-made source code samples on GitHub for various programming languages including C#, JavaScript, PHP, Python, Java, and more.",
    },
    "ai-invoice-parser": {
        title: "AI Invoice Parser",
        description:
            "Process invoices faster than ever by extracting data and structuring it automatically with our advanced AI. Get quick and accurate data from any invoice, no matter the layout. Returns well-structured JSON with vendor info, customer details, line items, payment details, and more.",
        endpoint: "POST /ai-invoice-parser",
    },
    "document-parser": {
        title: "Document Parser",
        description:
            "Template-based data extraction from any document type. Create custom extraction templates for forms, receipts, contracts, and other document types. Supports regex and position-based extraction, as well as table data extraction.",
        endpoint: "POST /v1/documentparser/parse",
    },
    "extract-attachment": {
        title: "PDF Extract Attachments",
        description:
            "Extract embedded files from PDF documents. This endpoint allows you to retrieve all attachments embedded in a PDF file, returning URLs to download each attachment along with metadata like filename and size.",
        endpoint: "POST /v1/pdf/extract/attachments",
    },
    "pdf-add": {
        title: "PDF Add",
        description:
            "Add text, images, forms, other PDFs, fill forms, links to external sites and external PDF files. You can update or modify PDF and scanned PDF files. Supports standard and international fonts including Japanese, Chinese, Korean, Hebrew, and Arabic.",
        endpoint: "POST /v1/pdf/edit/add",
    },
    "pdf-search-replace": {
        title: "PDF Search Text and Replace",
        description:
            "Find and replace text in PDF documents with support for case-sensitive search, regex patterns, and page-specific replacements.",
        endpoint: "POST /v1/pdf/edit/replace-text",
    },
    "pdf-search-delete": {
        title: "PDF Search and Delete Text",
        description:
            "Remove specific text from PDF documents. Supports case-sensitive search and page-specific deletions.",
        endpoint: "POST /v1/pdf/edit/delete-text",
    },
    "pdf-to-csv": {
        title: "PDF to CSV",
        description:
            "Convert PDF and scanned images into CSV representation with layout, columns, rows, and tables. Features advanced column detection, OCR support, and customizable line grouping options for optimal data extraction.",
        endpoint: "POST /v1/pdf/convert/to/csv",
    },
    "pdf-to-json": {
        title: "PDF to JSON",
        description:
            "Convert PDF documents to structured JSON format, preserving text layout and formatting information.",
        endpoint: "POST /v1/pdf/convert/to/json",
    },
    "pdf-to-text": {
        title: "PDF to Text",
        description:
            "Extract plain text from PDF documents with OCR support for scanned documents. Supports multiple languages and custom page ranges.",
        endpoint: "POST /v1/pdf/convert/to/text",
    },
    "pdf-to-excel": {
        title: "PDF to Excel",
        description:
            "Convert PDF tables to Excel spreadsheets (XLSX format) with layout preservation and table detection.",
        endpoint: "POST /v1/pdf/convert/to/xlsx",
    },
    "pdf-to-xml": {
        title: "PDF to XML",
        description:
            "Convert PDF documents to XML format, preserving document structure and metadata.",
        endpoint: "POST /v1/pdf/convert/to/xml",
    },
    "pdf-to-html": {
        title: "PDF to HTML",
        description:
            "Convert PDF to HTML with layout preservation. Maintains formatting, images, and document structure in the output HTML.",
        endpoint: "POST /v1/pdf/convert/to/html",
    },
    "pdf-to-image": {
        title: "PDF to Image",
        description:
            "Convert PDF pages to PNG or JPG images. Supports custom resolution, page ranges, and batch conversion.",
        endpoint: "POST /v1/pdf/convert/to/png",
    },
    "pdf-from-url": {
        title: "PDF from URL",
        description:
            "Convert web pages to PDF with customizable margins, paper size, headers, footers, and orientation. Supports background printing and JavaScript execution.",
        endpoint: "POST /v1/pdf/convert/from/url",
    },
    "pdf-from-html": {
        title: "PDF from HTML",
        description:
            "Generate PDF from HTML content with full CSS support. Perfect for creating invoices, reports, and documents from HTML templates.",
        endpoint: "POST /v1/pdf/convert/from/html",
    },
    "pdf-compress": {
        title: "PDF Compress",
        description:
            "Compress PDF files to reduce their size while maintaining quality. Optimizes images and embedded content for efficient file storage and transfer.",
        endpoint: "POST /v2/pdf/compress",
    },
    "pdf-merge": {
        title: "PDF Merge",
        description:
            "Combine multiple PDF files into a single document. Supports merging specific pages from each document and maintains document quality.",
        endpoint: "POST /v1/pdf/merge",
    },
    "pdf-split": {
        title: "PDF Split",
        description:
            "Split PDF into multiple files by page ranges or extract specific pages. Useful for separating large documents or extracting specific sections.",
        endpoint: "POST /v1/pdf/split",
    },
    "pdf-info": {
        title: "PDF Info Reader",
        description:
            "Get comprehensive PDF document information including page count, author, title, creation date, file size, encryption status, and other metadata.",
        endpoint: "POST /v1/pdf/info",
    },

    // Integrations
    "integrations-overview": {
        title: "DocuNexus Integrations",
        description:
            "DocuNexus can be integrated with a lot of online applications, services and platforms with little or no coding experience required. Automate your tasks and manage your workflows with Make, Zapier, n8n, Microsoft Power Automate, Google Apps Script, Salesforce, and more.",
    },
    "integration-make": {
        title: "Make Integration",
        description:
            "Make is a visual platform that lets you design, build, and automate anything – from simple tasks to complex workflows – in minutes. Connect DocuNexus with Make to automate document workflows seamlessly.",
    },
    "integration-zapier": {
        title: "Zapier Integration",
        description:
            "Connect DocuNexus with 5000+ apps through Zapier. Create automated workflows (Zaps) that trigger document processing, conversion, and data extraction automatically when events occur in your favorite apps.",
    },
    "integration-n8n": {
        title: "n8n Integration",
        description:
            "n8n is a fair-code workflow automation tool. Use DocuNexus nodes in n8n to build sophisticated document processing workflows with full control over your automation infrastructure.",
    },
    "integration-power-automate": {
        title: "Microsoft Power Automate",
        description:
            "Enterprise-grade automation with Microsoft Power Automate. Integrate DocuNexus with Office 365, SharePoint, Azure, and other Microsoft services for seamless document workflows.",
    },
    "integration-google-apps": {
        title: "Google Apps Script",
        description:
            "Automate Google Workspace with DocuNexus. Process Gmail attachments, convert Google Docs to PDF, extract data from invoices in Drive, and more using Google Apps Script.",
    },
    "integration-salesforce": {
        title: "Salesforce Integration",
        description:
            "Sync extracted document data directly to Salesforce CRM. Auto-process customer invoices, extract data from contracts, generate PDF quotes, and archive documents to Salesforce Files.",
    },
    "integration-other": {
        title: "Other Platform Integrations",
        description:
            "DocuNexus integrates with many other platforms including Pabbly Connect, Airtable, SharePoint, and any custom application using our REST API. Build custom integrations in any programming language.",
    },

    // Knowledge Base
    "kb-overview": {
        title: "Knowledge Base Overview",
        description:
            "Find answers to frequently asked questions and explore helpful guides. Organized by category to help you quickly resolve issues and make the most of DocuNexus.",
    },
    "kb-general": {
        title: "General",
        description:
            "Common questions and tips about DocuNexus including custom fonts usage, output file access and expiration, white-labeling output links, and background job processing.",
    },
    "kb-extract": {
        title: "Extract",
        description:
            "Data extraction FAQ including Document Parser template creation guide, OCR optimization tips, and best practices for extracting data from various document types.",
    },
    "kb-convert": {
        title: "Convert",
        description:
            "PDF conversion questions including best practices for PDF to CSV, language support for OCR, Excel vs CSV output, and HTML to PDF rendering tips.",
    },
    "kb-create-edit": {
        title: "Create/Edit",
        description:
            "PDF modification help including adding elements to PDFs, form filling, watermarking, and working with annotations and images.",
    },
    "kb-manage": {
        title: "Manage",
        description:
            "File management and storage including upload options, job status checking, rate limits, file size limits, and temporary file handling.",
    },
    "kb-security": {
        title: "Security",
        description:
            "Data safety and encryption including API key security best practices, data privacy measures, file access control, and webhook security verification.",
    },
    "kb-encryption": {
        title: "User-Controlled Encryption",
        description:
            "Encrypt your data before it reaches DocuNexus servers. Full control over encryption keys with AES128, AES192, and AES256 support. Zero-knowledge architecture for maximum data security.",
    },

    // API Tester
    "api-tester-overview": {
        title: "API Tester Overview",
        description:
            "The API Tester helps you quickly explore and test our API endpoints. Send real requests, check responses, and estimate credit usage, all in one place. Perfect for learning how the API works before integration.",
    },
    "api-tester-getting-started": {
        title: "Getting Started with API Tester",
        description:
            "Get your API key, choose an endpoint, configure parameters, and test requests interactively. See response codes, view output files, and understand the API behavior without writing code.",
    },
    "api-tester-usage": {
        title: "Credit Usage",
        description:
            "Understanding credit costs for different operations. Each API operation consumes credits based on operation type, file size, page count, and processing complexity. Use the built-in calculator to estimate costs.",
    },
    "api-tester-async": {
        title: "Working with Async Mode",
        description:
            "Background processing for large files and long-running operations. Submit requests with async=true, receive jobId, poll for status, and get results when complete. Perfect for batch processing and webhook callbacks.",
    },
};

function CodeBlock({ code, language = "javascript" }: { code: string; language?: string }) {
    const [copied, setCopied] = useState(false);

    const copyCode = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group">
            <pre className="bg-ink text-canvas rounded-lg p-4 overflow-x-auto text-sm font-mono leading-6">
                <code>{code}</code>
            </pre>
            <button
                onClick={copyCode}
                className="absolute top-3 right-3 p-2 rounded-md bg-foreground/10 text-canvas/60 hover:text-canvas opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Copy code"
            >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
        </div>
    );
}

const PdfCoApiDocs = () => {
    const [activeSection, setActiveSection] = useState("introduction");

    return (
        <Layout showFooter={false}>
            <div className="flex min-h-[calc(100vh-5rem)]">
                {/* Sidebar */}
                <aside className="hidden lg:block w-64 border-r bg-secondary/30 p-6 overflow-y-auto">
                    <div className="mb-6">
                        <h2 className="font-heading text-lg font-bold mb-2">DocuNexus API</h2>
                        <p className="text-xs text-muted-foreground">
                            Complete API Reference
                        </p>
                    </div>
                    <nav className="space-y-6">
                        {sidebarItems.map((category) => (
                            <div key={category.category}>
                                <h3 className="font-heading text-sm text-muted-foreground mb-2">
                                    {category.category}
                                </h3>
                                <ul className="space-y-1">
                                    {category.items.map((item) => (
                                        <li key={item.id}>
                                            <button
                                                onClick={() => setActiveSection(item.id)}
                                                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${activeSection === item.id
                                                    ? "bg-primary text-primary-foreground"
                                                    : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                                                    }`}
                                            >
                                                <ChevronRight
                                                    className={`w-3 h-3 transition-transform ${activeSection === item.id ? "rotate-90" : ""
                                                        }`}
                                                />
                                                {item.label}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto">
                    <div className="max-w-4xl mx-auto p-6 lg:p-12">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Breadcrumb */}
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                                <span>DocuNexus API Docs</span>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-foreground">
                                    {docContent[activeSection]?.title}
                                </span>
                            </div>

                            {/* Content */}
                            <h1 className="font-heading text-3xl md:text-4xl mb-4">
                                {docContent[activeSection]?.title}
                            </h1>

                            {docContent[activeSection]?.endpoint && (
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 bg-accent/10 rounded-md border border-accent/20">
                                    <Code className="w-4 h-4 text-accent" />
                                    <span className="font-mono text-sm text-accent">
                                        {docContent[activeSection].endpoint}
                                    </span>
                                </div>
                            )}

                            <p className="text-lg text-muted-foreground mb-8">
                                {docContent[activeSection]?.description}
                            </p>

                            {/* Base URL for API reference */}
                            {activeSection === "introduction" && (
                                <div className="mb-8 p-4 bg-accent/10 rounded-xl border border-accent/20">
                                    <h3 className="font-heading text-lg mb-2 flex items-center gap-2">
                                        <Globe className="w-5 h-5 text-accent" />
                                        API Base URL
                                    </h3>
                                    <code className="text-accent font-mono">
                                        https://api.DocuNexus/v1
                                    </code>
                                </div>
                            )}

                            {/* Code Example */}
                            <div className="space-y-6">
                                <h2 className="font-heading text-xl">
                                    {activeSection === "response-codes" ? "HTTP Status Codes" : "Example"}
                                </h2>
                                <CodeBlock code={codeExamples[activeSection as keyof typeof codeExamples]} />
                            </div>

                            {/* Additional Features Info */}
                            {activeSection === "ai-invoice-parser" && (
                                <div className="mt-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
                                    <h3 className="font-heading text-lg mb-3 flex items-center gap-2">
                                        <Zap className="w-5 h-5 text-accent" />
                                        Key Features
                                    </h3>
                                    <ul className="space-y-2 text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Advanced AI extracts data from any invoice layout automatically</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Returns structured JSON with vendor, customer, line items, and totals</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Support for custom fields like store number, delivery date, etc.</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Multi-language support for international invoices</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Asynchronous processing with webhook callbacks</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {activeSection === "pdf-add" && (
                                <div className="mt-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
                                    <h3 className="font-heading text-lg mb-3 flex items-center gap-2">
                                        <FileText className="w-5 h-5 text-accent" />
                                        Capabilities
                                    </h3>
                                    <ul className="space-y-2 text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Add text with custom fonts, sizes, colors, and positioning</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Insert images with aspect ratio preservation</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Create and fill PDF forms programmatically</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Add hyperlinks to external URLs or PDF pages</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span>Support for international fonts (CJK, Hebrew, Arabic)</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {activeSection === "authentication" && (
                                <div className="mt-8 p-6 bg-amber-500/10 rounded-xl border border-amber-500/20">
                                    <h3 className="font-heading text-lg mb-2 flex items-center gap-2">
                                        <Lock className="w-5 h-5 text-amber-600" />
                                        Important
                                    </h3>
                                    <p className="text-muted-foreground">
                                        Keep your API key secure and never expose it in client-side code or public repositories.
                                        Generate your API key from the{" "}
                                        <a
                                            href="https://app.DocuNexus/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-accent hover:underline"
                                        >
                                            DocuNexus Dashboard
                                        </a>
                                        .
                                    </p>
                                </div>
                            )}

                            {/* Integrations Overview */}
                            {activeSection === "integrations-overview" && (
                                <div className="mt-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
                                    <h3 className="font-heading text-lg mb-3 flex items-center gap-2">
                                        <Zap className="w-5 h-5 text-accent" />
                                        Available Integration Platforms
                                    </h3>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong>Make</strong> - Visual workflow automation</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong>Zapier</strong> - Connect with 5000+ apps</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong>n8n</strong> - Self-hosted automation</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong>Power Automate</strong> - Microsoft enterprise</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong>Google Apps Script</strong> - Google Workspace</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong>Salesforce</strong> - CRM integration</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {/* Knowledge Base Overview */}
                            {activeSection === "kb-overview" && (
                                <div className="mt-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
                                    <h3 className="font-heading text-lg mb-3 flex items-center gap-2">
                                        <FileText className="w-5 h-5 text-accent" />
                                        Knowledge Base Categories
                                    </h3>
                                    <ul className="space-y-2 text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong className="text-foreground">General</strong> - Custom fonts, file access, async mode</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong className="text-foreground">Extract</strong> - Document Parser templates, OCR tips</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong className="text-foreground">Convert</strong> - PDF conversion tips, language support</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong className="text-foreground">Create/Edit</strong> - PDF modification, form filling</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong className="text-foreground">Manage</strong> - File upload, job status, rate limits</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span><strong className="text-foreground">Security</strong> - API key protection, data privacy</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {/* API Tester Overview */}
                            {activeSection === "api-tester-overview" && (
                                <div className="mt-8 space-y-6">
                                    <div className="p-6 bg-accent/10 rounded-xl border border-accent/20">
                                        <h3 className="font-heading text-lg mb-3 flex items-center gap-2">
                                            <Zap className="w-5 h-5 text-accent" />
                                            API Tester Features
                                        </h3>
                                        <ul className="space-y-2 text-muted-foreground">
                                            <li className="flex items-start gap-2">
                                                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                                <span>Test endpoints interactively without code</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                                <span>See real-time API responses and output files</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                                <span>Estimate credit usage before integration</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                                <span>Generate code samples in multiple languages</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="p-6 bg-green-500/10 rounded-xl border border-green-500/20">
                                        <h3 className="font-heading text-lg mb-2 flex items-center gap-2">
                                            <Globe className="w-5 h-5 text-green-600" />
                                            Access API Tester
                                        </h3>
                                        <p className="text-muted-foreground mb-2">
                                            Visit the interactive API Tester:
                                        </p>
                                        <a
                                            href="https://apidocs.DocuNexus/api-tester"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-accent hover:underline font-mono"
                                        >
                                            https://apidocs.DocuNexus/api-tester
                                        </a>
                                    </div>
                                </div>
                            )}

                            {/* Security sections */}
                            {(activeSection === "kb-security" || activeSection === "kb-encryption") && (
                                <div className="mt-8 p-6 bg-amber-500/10 rounded-xl border border-amber-500/20">
                                    <h3 className="font-heading text-lg mb-2 flex items-center gap-2">
                                        <Lock className="w-5 h-5 text-amber-600" />
                                        Security Best Practices
                                    </h3>
                                    <p className="text-muted-foreground">
                                        {activeSection === "kb-encryption"
                                            ? "User-controlled encryption provides zero-knowledge architecture. Your data is encrypted before reaching DocuNexus servers."
                                            : "Always keep your API keys secure, use environment variables, and never expose them in client-side code. DocuNexus is SOC 2 compliant."}
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </main>
            </div>
        </Layout>
    );
};

export default PdfCoApiDocs;

