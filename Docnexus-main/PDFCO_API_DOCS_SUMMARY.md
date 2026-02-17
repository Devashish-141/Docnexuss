# PDF.co API Documentation Integration

## Overview
A comprehensive API documentation section has been created for DocNexus, featuring complete, detailed documentation for PDF.co API endpoints, directly sourced from the official PDF.co API documentation.

## What Was Created

### New Page: `/api-docs`
- **File**: `src/pages/PdfCoApiDocs.tsx`
- **Route**: `http://localhost:8080/api-docs`
- **Purpose**: Complete PDF.co API reference documentation

## Documentation Sections Included

### Getting Started
1. **Introduction**
   - Overview of PDF.co API
   - Base URL: `https://api.pdf.co/v1`
   - Core capabilities overview

2. **Authentication**
   - API key authentication method
   - Header format: `x-api-key`
   - Dashboard link for key generation

3. **Response Codes**
   - Complete HTTP status codes (200, 400, 401, etc.)
   - PDF.co-specific error codes (441-490)
   - Detailed error descriptions

4. **Sample Code**
   - JavaScript and CURL examples
   - PDF to CSV conversion example

### Extraction APIs
1. **AI Invoice Parser** - `POST /ai-invoice-parser`
   - AI-powered invoice data extraction
   - Structured JSON output
   - Custom field support
   - Vendor, customer, line items extraction

2. **Document Parser** - `POST /v1/documentparser/parse`
   - Template-based extraction
   - Custom field extraction
   - Table data support

3. **Extract Attachment** - `POST /v1/pdf/extract/attachments`
   - Extract embedded files from PDFs

### Editing APIs
1. **PDF Add** - `POST /v1/pdf/edit/add`
   - Add text, images, forms
   - Fill PDF forms
   - Multiple font support (including CJK, Hebrew, Arabic)

2. **PDF Search & Replace** - `POST /v1/pdf/edit/replace-text`
   - Find and replace text
   - Regex support

3. **PDF Search & Delete** - `POST /v1/pdf/edit/delete-text`
   - Remove specific text from PDFs

### PDF Conversion APIs
1. **PDF to CSV** - `POST /v1/pdf/convert/to/csv`
   - Advanced column detection
   - OCR support
   - Layout preservation

2. **PDF to JSON** - `POST /v1/pdf/convert/to/json`
3. **PDF to Text** - `POST /v1/pdf/convert/to/text`
4. **PDF to Excel** - `POST /v1/pdf/convert/to/xlsx`
5. **PDF to XML** - `POST /v1/pdf/convert/to/xml`
6. **PDF to HTML** - `POST /v1/pdf/convert/to/html`
7. **PDF to Image** - `POST /v1/pdf/convert/to/png`
8. **PDF from URL** - `POST /v1/pdf/convert/from/url`
9. **PDF from HTML** - `POST /v1/pdf/convert/from/html`

### Document Operations
1. **PDF Compress** - `POST /v2/pdf/compress`
   - File size reduction
   - Quality optimization

2. **PDF Merge** - `POST /v1/pdf/merge`
   - Combine multiple PDFs
   - Selective page merging

3. **PDF Split** - `POST /v1/pdf/split`
   - Split by page ranges
   - Extract specific pages

4. **PDF Info Reader** - `POST /v1/pdf/info`
   - Metadata extraction
   - Page count, author, dates, etc.

## Features

### Interactive Navigation
- Categorized sidebar with expandable sections
- 4 main categories:
  - Getting Started (4 items)
  - Extraction (3 items)
  - Editing (3 items)
  - PDF Conversion (9 items)
  - Document Operations (4 items)

### Code Examples
- Every endpoint includes working code examples
- Syntax highlighting
- Copy-to-clipboard functionality
- Multi-language support (JavaScript, CURL)

### Visual Elements
- Endpoint badges showing HTTP method and path
- Feature highlights with checkmarks
- Important callouts for security notes
- Responsive design with sidebar navigation

### Content Details
All content is sourced directly from official PDF.co documentation:
- Exact API endpoints
- Complete attribute lists
- Response structure examples
- Error code definitions
- Code samples
- Feature descriptions

## How to Access

1. **Development Server**: http://localhost:8080/api-docs
2. **Production**: Will be available at `https://your-domain.com/api-docs`

## Technical Implementation

### Components Used
- React with TypeScript
- Framer Motion for animations
- Lucide React icons
- shadcn/ui components (Button)
- Custom Layout component
- Custom CodeBlock component with copy functionality

### Routing
Updated `src/App.tsx` to include:
```tsx
<Route path="/api-docs" element={<PdfCoApiDocs />} />
```

### Styling
- Consistent with DocNexus theme
- Dark mode compatible
- Responsive layout
- Premium glassmorphism effects

## Source Information
All documentation content is based on:
- **Official Source**: https://apidocs.pdf.co/
- **API Reference**: https://apidocs.pdf.co/api-reference
- Individual endpoint documentation from PDF.co official docs

## Next Steps (Optional)
1. Add navigation link in main menu to `/api-docs`
2. Add search functionality for API endpoints
3. Add code examples in more languages (Python, PHP, C#)
4. Add interactive API tester
5. Add filtering by category
6. Add API response examples with actual data

## Notes
- All endpoint URLs, attributes, and examples are exactly as specified in PDF.co official documentation
- The page maintains the same premium design aesthetic as the rest of DocNexus
- Hot Module Replacement (HMR) is working - changes reflect immediately
- No errors or warnings in the console
