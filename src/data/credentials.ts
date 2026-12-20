export interface DocumentPreviewItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  thumbSrc: string;
  documentSrc: string;
  downloadName: string;
  docRole?: 'Completion Certificate' | 'Work Experience (Form-G)' | 'Purchase Order' | 'Work Order' | 'Registration' | 'Trademark E-Register';
}

export interface ScopeStepItem {
  stepNumber: string;
  title: string;
  description: string;
}

export interface CertificateRecord extends DocumentPreviewItem {
  issuingAuthority: string;
  certificateNumber: string;
  issueDate: string;
  validUntil: string;
  scope: string;
  published: boolean;
}

export interface CompletedProjectCertification {
  id: string;
  shortName: string;
  projectTitle: string;
  issuingContractor: string;
  workCategory: string;
  actualCompletionDate: string;
  completionYear: string;
  completionCertificateDate: string;
  certificateYear: string;
  certifiedWorkValue: string;
  certifiedWorkValueShort: string;
  purchaseOrderSummary?: string;
  overview: string;
  featuredOnHomepage: boolean;
  primaryCertificate: DocumentPreviewItem;
  supportingDocuments: DocumentPreviewItem[];
  formGAssessment?: {
    issuingAuthority: string;
    agreementAmount: string;
    startDate: string;
    stipulatedCompletion: string;
    actualCompletion: string;
    ratings: Array<{ metric: string; grade: string }>;
  };
}

export interface PurchaseOrderReferenceItem {
  id: string;
  issuingClient: string;
  projectName: string;
  documentType: 'Purchase Order' | 'Work Order';
  referenceNo: string;
  orderDate: string;
  orderValue: string;
  scopeSummary: string;
  document: DocumentPreviewItem;
}

export interface TenderReferenceItem {
  id: string;
  authority: string;
  workTitle: string;
  referenceNumber: string;
  dateLabel: string;
  description: string;
  document?: DocumentPreviewItem;
}

export interface ApprovedMakeReferenceItem {
  id: string;
  category:
    | 'HDHMR Boards'
    | 'WPC / Doors / Windows / Frames'
    | 'Modular Kitchen / Cupboards'
    | 'Wooden Door Frames and Shutters'
    | 'Modular Kitchen and Wardrobe OEM References';
  materialProductTitle: string;
  sourceDocument: string;
  pageReference: string;
  exactWording: string;
  document: DocumentPreviewItem;
}

export const scopeOfWorkSteps: ScopeStepItem[] = [
  {
    stepNumber: '01',
    title: 'Site Inspection & Requirement Analysis',
    description: 'Understanding customer needs, room geometry, plumbing/electrical constraints, and space feasibility.',
  },
  {
    stepNumber: '02',
    title: 'Designing Using CAD & Advanced Design Software',
    description: 'Creating detailed architectural layouts, elevations, and technical joinery drawings prior to fabrication.',
  },
  {
    stepNumber: '03',
    title: 'Design Verification & Customer Approval',
    description: 'Collaborating closely with homeowners, architects, and project teams to finalize and sign off every dimension.',
  },
  {
    stepNumber: '04',
    title: 'Material Selection & Procurement',
    description: 'Selecting calibrated plywood, HDHMR, boards, veneers, laminates, and hardware matched to usage zones.',
  },
  {
    stepNumber: '05',
    title: 'Material Quality Inspection',
    description: 'Inspecting incoming raw timber, core sheets, and fittings against internal quality benchmarks.',
  },
  {
    stepNumber: '06',
    title: 'Precision Manufacturing',
    description: 'Factory-driven precision sizing, edge banding, grooving, and shutter assembly at our Mundka plant.',
  },
  {
    stepNumber: '07',
    title: 'Final Product Quality Inspection',
    description: 'Thorough hardware, edge finish, and dimensional verification checks prior to site dispatch.',
  },
  {
    stepNumber: '08',
    title: 'Secure Packaging & Delivery',
    description: 'Protective transit packaging and scheduled logistics directly to the residential or institutional site.',
  },
  {
    stepNumber: '09',
    title: 'Professional Installation',
    description: 'Trained technical teams carry out on-site leveling, carcass anchoring, shutter alignment, and hardware fitting.',
  },
  {
    stepNumber: '10',
    title: 'After-Sales Service',
    description: 'Dedicated post-installation alignment, support, and maintenance assistance.',
  },
];

export const companyWhyChooseUsPillars = [
  {
    index: '01',
    title: 'Superior Craftsmanship',
    description: 'High-grade core materials combined with precision manufacturing techniques backed by 20 years of timber and plywood expertise.',
  },
  {
    index: '02',
    title: 'Innovative Designs',
    description: 'Contemporary, space-saving modular layouts and door profiles shaped to residential and institutional architecture.',
  },
  {
    index: '03',
    title: 'Tailor-Made Customization',
    description: 'Every dimension, core specification, shutter finish, and hardware channel configured to individual project requirements.',
  },
  {
    index: '04',
    title: 'Quality Materials & Partnerships',
    description: 'Working with verified building-material brands including Kitply, Greenply, Archidply, Duroply, Hettich, Action Tesa, and Hafele.',
  },
  {
    index: '05',
    title: 'Advanced Manufacturing Techniques',
    description: 'Structured factory fabrication at Mundka, New Delhi delivering uniform edge-banding tolerances and repeatable joinery.',
  },
  {
    index: '06',
    title: 'Trained Workforce & Customer Satisfaction',
    description: 'Dedicated in-house fabrication technicians and on-site installers committed to clean handovers and responsive service.',
  },
];

export const companyRegistrations = {
  gst: {
    legalName: 'Mohit Maheshwari',
    tradeName: 'Neelkanth Wood Industries',
    constitution: 'Proprietorship',
    gstin: '07AMVPM7868H1Z3',
    effectiveFrom: '04/08/2020',
    issueDate: '10/03/2022',
    certificateDoc: {
      id: 'doc-gst-reg-06',
      title: 'Form GST REG-06 — GST Registration Certificate',
      subtitle: 'GSTIN: 07AMVPM7868H1Z3 · Proprietorship',
      description:
        'Official Government of India Form GST REG-06 registration certificate issued to Mohit Maheshwari (Trade Name: Neelkanth Wood Industries), effective from 04/08/2020.',
      thumbSrc: '/documents/registrations/gst-registration-certificate-thumb.webp',
      documentSrc: '/documents/registrations/gst-registration-certificate.jpg',
      downloadName: 'NWI-GST-Registration-Certificate-07AMVPM7868H1Z3.jpg',
      docRole: 'Registration',
    } as DocumentPreviewItem,
    annexureADoc: {
      id: 'doc-gst-annex-a',
      title: 'Form GST REG-06 — Annexure A',
      subtitle: 'GSTIN: 07AMVPM7868H1Z3',
      description: 'Official GST registration Annexure A confirming principal place of business in Delhi.',
      thumbSrc: '/documents/registrations/gst-registration-annexure-a-thumb.webp',
      documentSrc: '/documents/registrations/gst-registration-annexure-a.jpg',
      downloadName: 'NWI-GST-Annexure-A.jpg',
      docRole: 'Registration',
    } as DocumentPreviewItem,
  },
  udyam: {
    enterpriseName: 'NEELKANTH WOOD INDUSTRIES',
    udyamNumber: 'UDYAM-DL-06-0069399',
    registrationDate: '28/12/2022',
    commencementDate: '04/08/2020',
    majorActivity: 'Manufacturing',
    industry: 'Manufacture of wooden furniture (NIC 31001 — Manufacture of furniture made of wood)',
    classificationHistory: 'Small (FY 2024-25 & 2023-24) · Micro (FY 2022-23)',
    certificateDoc: {
      id: 'doc-udyam-reg',
      title: 'MSME Udyam Registration Certificate',
      subtitle: 'UDYAM-DL-06-0069399 · Manufacturing',
      description:
        'Official Ministry of MSME Udyam Registration Certificate for Neelkanth Wood Industries (proprietor personal email redacted for privacy).',
      thumbSrc: '/documents/registrations/msme-udyam-certificate-thumb.webp',
      documentSrc: '/documents/registrations/msme-udyam-certificate.jpg',
      downloadName: 'NWI-MSME-Udyam-Certificate-UDYAM-DL-06-0069399.jpg',
      docRole: 'Registration',
    } as DocumentPreviewItem,
  },
};

export const trademarkApplicationRecord = {
  heading: 'Trademark Application Filed – NWI Device',
  mark: 'NWI with device',
  applicationNumber: '6901529',
  classNumber: '20',
  applicationDate: '12/03/2025',
  proprietor: 'Mohit Maheshwari (Single Firm)',
  status: 'Send To Vienna',
  userDetail: 'Proposed to be used',
  eRegisterNotice:
    'This is an official Trade Marks Registry e-Register application-status extract marked "(NOT FOR LEGAL USE)". Application No. 6901529 is a pending trademark application, not a registered trademark certificate.',
  goodsSummary:
    'Class 20: Modular kitchen, cupboards, cabinets, doors, wooden frame, dressing table, furniture, almirah, wooden shelves, desks, and wooden tables as included in Class 20.',
  document: {
    id: 'doc-trademark-6901529',
    title: 'Trademark Application E-Register — Application No. 6901529',
    subtitle: 'Trademark Application Filed – NWI Device (NOT FOR LEGAL USE)',
    description:
      'Trade Marks Registry e-Register extract as on 12/03/2025 showing status "Send To Vienna" for "NWI with device" under Class 20 (residential address, email, and attorney address redacted for privacy).',
    thumbSrc: '/documents/trademark/nwi-trademark-application-6901529-thumb.webp',
    documentSrc: '/documents/trademark/nwi-trademark-application-6901529.jpg',
    downloadName: 'NWI-Trademark-Application-6901529-Status-Reference.jpg',
    docRole: 'Trademark E-Register',
  } as DocumentPreviewItem,
};

export const completedProjectCertifications: CompletedProjectCertification[] = [
  {
    id: 'aiims-jodhpur',
    shortName: 'AIIMS Jodhpur',
    projectTitle: 'C/o Type V Quarters, AIIMS Jodhpur',
    issuingContractor: 'Kanwarji Construction Co.',
    workCategory: 'Modular Kitchen, Wardrobe & Vanity',
    actualCompletionDate: '30 June 2023',
    completionYear: '2023',
    completionCertificateDate: '19 December 2024',
    certificateYear: '2024',
    certifiedWorkValue: '₹5,31,59,700',
    certifiedWorkValueShort: '₹5.31 Crore',
    purchaseOrderSummary: 'Supporting Purchase Order dated 19 November 2021 for Rs. 6.00 Crore ± 10% (96 flats, per B.O.Q.)',
    overview:
      'Executed factory-made modular kitchens, wardrobes, and vanity counters for Type-V residential quarters at AIIMS Jodhpur as sub-contractor to M/s. Kanwarji Construction Co., completed 30 June 2023 with zero liquidated damages (NILL).',
    featuredOnHomepage: true,
    primaryCertificate: {
      id: 'aiims-completion-cert',
      title: 'AIIMS Jodhpur — Completion Certificate (19 December 2024)',
      subtitle: 'Issued by Kanwarji Construction Co. · Certified Value ₹5,31,59,700',
      description:
        'Original Completion Certificate (Ref: KCC/Completion/Jodhpur/Fri.(iii)) certifying execution of Modular Kitchen, Wardrobe and Vanity amounting to Rs. 5,31,59,700.00 at C/o Type V, Quarter at AIIMS, Jodhpur.',
      thumbSrc: '/documents/projects/aiims-jodhpur/kanwarji-completion-certificate-thumb.webp',
      documentSrc: '/documents/projects/aiims-jodhpur/kanwarji-completion-certificate.jpg',
      downloadName: 'AIIMS-Jodhpur-Completion-Certificate-Kanwarji.jpg',
      docRole: 'Completion Certificate',
    },
    supportingDocuments: [
      {
        id: 'aiims-completion-cert-gallery',
        title: 'Completion Certificate (19 Dec 2024)',
        subtitle: 'Ref: KCC/Completion/Jodhpur/Fri.(iii)',
        description:
          'Certifies satisfactory execution of Modular Kitchen, Wardrobe and Vanity amounting to Rs. 5,31,59,700.00 by M/s. Neelkanth Wood Industries.',
        thumbSrc: '/documents/projects/aiims-jodhpur/kanwarji-completion-certificate-thumb.webp',
        documentSrc: '/documents/projects/aiims-jodhpur/kanwarji-completion-certificate.jpg',
        downloadName: 'AIIMS-Jodhpur-Completion-Certificate-Kanwarji.jpg',
        docRole: 'Completion Certificate',
      },
      {
        id: 'aiims-form-g',
        title: 'Work Experience Certificate — Form G (19 Dec 2024)',
        subtitle: 'Ref: KCC/AIIMS/Jodhpur/Fri.(i) · 2 Basement + 8 Storey (26.00 m)',
        description:
          'Formal Form-G Work Experience Certificate documenting Agreement Amount ₹5,40,00,000.00, Cost of Work on Completion ₹5,31,59,700.00, Actual Completion 30 June 2023, NILL delay compensation, and Performance Report grades.',
        thumbSrc: '/documents/projects/aiims-jodhpur/kanwarji-work-experience-form-g-thumb.webp',
        documentSrc: '/documents/projects/aiims-jodhpur/kanwarji-work-experience-form-g.jpg',
        downloadName: 'AIIMS-Jodhpur-Form-G-Work-Experience.jpg',
        docRole: 'Work Experience (Form-G)',
      },
      {
        id: 'aiims-po-2021',
        title: 'Purchase Order (19 November 2021)',
        subtitle: 'Ref: KCC/P.O./Jodhpur/Fri.(i) · Order Value ₹6.00 Crore ± 10%',
        description:
          'Initial Purchase Order issued on 19 November 2021 for Modular Cabinet, Modular Kitchen, Vanity counters, Sliding doors, and Wire Mesh Door across 96 flats (shown as a PO record distinct from the ₹5,31,59,700 certified completion figure).',
        thumbSrc: '/documents/projects/aiims-jodhpur/kanwarji-purchase-order-2021-thumb.webp',
        documentSrc: '/documents/projects/aiims-jodhpur/kanwarji-purchase-order-2021.jpg',
        downloadName: 'AIIMS-Jodhpur-Purchase-Order-19-Nov-2021.jpg',
        docRole: 'Purchase Order',
      },
    ],
    formGAssessment: {
      issuingAuthority: 'M/s. Kanwarji Construction Co. (Form-G Work Experience Certificate, dated 19.12.2024)',
      agreementAmount: '₹5,40,00,000.00',
      startDate: '4 April 2022',
      stipulatedCompletion: '21 December 2022',
      actualCompletion: '30 June 2023 (Delay Compensation Levied: NILL)',
      ratings: [
        { metric: 'Quality of Work', grade: 'Very Good' },
        { metric: 'Resourcefulness', grade: 'Outstanding' },
        { metric: 'Financial Soundness', grade: 'Outstanding' },
        { metric: 'Technical Proficiency', grade: 'Very Good' },
        { metric: 'General Behaviour', grade: 'Outstanding' },
      ],
    },
  },
  {
    id: 'iiser-bhopal',
    shortName: 'IISER Bhopal',
    projectTitle: 'IISER College, Bhopal',
    issuingContractor: 'MIA Construction Pvt. Ltd.',
    workCategory: 'Modular Kitchen & Wardrobe',
    actualCompletionDate: '30 November 2023',
    completionYear: '2023',
    completionCertificateDate: '19 September 2024',
    certificateYear: '2024',
    certifiedWorkValue: '₹2,28,85,800',
    certifiedWorkValueShort: '₹2.28 Crore',
    purchaseOrderSummary: 'Separate Purchase Order dated 01 March 2023: ₹2,64,41,440.00 incl. 18% GST (6,400 sqft Kitchen + 8,700 sqft Cupboard)',
    overview:
      'Executed factory-made modular kitchens and wardrobes for M/s. MIA Construction Pvt. Ltd. at the IISER College campus project in Bhopal, completed on 30 November 2023 with final Completion Certificate issued 19 September 2024.',
    featuredOnHomepage: true,
    primaryCertificate: {
      id: 'iiser-completion-cert',
      title: 'IISER Bhopal — Completion Certificate (19 September 2024)',
      subtitle: 'Issued by M I A Construction Pvt. Ltd. · Certified Value ₹2,28,85,800',
      description:
        'Original Completion Certificate certifying satisfactory completion on 30.11.2023 of making and supplying Modular Kitchen & Wardrobe at IISER, Bhopal amounting to Rs. 2,28,85,800/-.',
      thumbSrc: '/documents/projects/iiser-bhopal/mia-completion-certificate-2024-thumb.webp',
      documentSrc: '/documents/projects/iiser-bhopal/mia-completion-certificate-2024.jpg',
      downloadName: 'IISER-Bhopal-Completion-Certificate-MIA.jpg',
      docRole: 'Completion Certificate',
    },
    supportingDocuments: [
      {
        id: 'iiser-completion-cert-gallery',
        title: 'Completion Certificate (19 September 2024)',
        subtitle: 'Completed Work Date: 30.11.2023 · Value: ₹2,28,85,800',
        description:
          'Issued by M I A Construction Pvt. Ltd. certifying satisfactory completion of Modular Kitchen & Wardrobe work at IISER, Bhopal.',
        thumbSrc: '/documents/projects/iiser-bhopal/mia-completion-certificate-2024-thumb.webp',
        documentSrc: '/documents/projects/iiser-bhopal/mia-completion-certificate-2024.jpg',
        downloadName: 'IISER-Bhopal-Completion-Certificate-MIA.jpg',
        docRole: 'Completion Certificate',
      },
      {
        id: 'iiser-po-2023',
        title: 'Purchase Order (01 March 2023)',
        subtitle: 'Order Value (Incl. GST): ₹2,64,41,440.00 (Separate from Certified Completion Value)',
        description:
          'Initial Purchase Order issued by M I A Construction Pvt. Ltd. on 01.03.2023 for factory-made Modular Kitchen (approx. 6,400 sqft) and Modular Cupboard (approx. 8,700 sqft). Site phone numbers redacted for privacy.',
        thumbSrc: '/documents/projects/iiser-bhopal/mia-purchase-order-2023-thumb.webp',
        documentSrc: '/documents/projects/iiser-bhopal/mia-purchase-order-2023.jpg',
        downloadName: 'IISER-Bhopal-Purchase-Order-01-Mar-2023.jpg',
        docRole: 'Purchase Order',
      },
    ],
  },
  {
    id: 'cgewho-mohali',
    shortName: 'CGEWHO Mohali Phase-II',
    projectTitle: 'CGEWHO Housing Project, Mohali (Phase-II)',
    issuingContractor: 'Kanwarji Construction Co.',
    workCategory: 'Modular Kitchen, Wardrobe & TV Panel',
    actualCompletionDate: 'Certified on 19 December 2024',
    completionYear: '2024',
    completionCertificateDate: '19 December 2024',
    certificateYear: '2024',
    certifiedWorkValue: '₹3,67,89,295',
    certifiedWorkValueShort: '₹3.67 Crore',
    purchaseOrderSummary: 'Work Order Ref: KCC/W.O./Mohali/Fri.(i) dated 31 March 2023 for ₹3,60,00,000 ± 5% (166 flats)',
    overview:
      'Executed modular kitchens, wardrobes, and TV panels across 166 flats for M/s. Kanwarji Construction Co. at the CGEWHO Housing Project in Mohali.',
    featuredOnHomepage: false,
    primaryCertificate: {
      id: 'mohali-completion-cert',
      title: 'CGEWHO Mohali — Completion Certificate (19 December 2024)',
      subtitle: 'Ref: KCC/Completion/Mohali/Fri.(iv) · Value ₹3,67,89,295',
      description:
        'Completion Certificate issued by Kanwarji Construction Co. certifying execution of Modular Kitchen, Wardrobe and TV Panel amounting to Rs. 3,67,89,295.00.',
      thumbSrc: '/documents/projects/additional-orders/kanwarji-mohali-completion-2024-thumb.webp',
      documentSrc: '/documents/projects/additional-orders/kanwarji-mohali-completion-2024.jpg',
      downloadName: 'CGEWHO-Mohali-Completion-Certificate-Kanwarji.jpg',
      docRole: 'Completion Certificate',
    },
    supportingDocuments: [
      {
        id: 'mohali-completion-cert-gallery',
        title: 'Completion Certificate (19 December 2024)',
        subtitle: 'Ref: KCC/Completion/Mohali/Fri.(iv)',
        description: 'Certifies execution amounting to Rs. 3,67,89,295.00 at CGEWHO Housing Project, Mohali.',
        thumbSrc: '/documents/projects/additional-orders/kanwarji-mohali-completion-2024-thumb.webp',
        documentSrc: '/documents/projects/additional-orders/kanwarji-mohali-completion-2024.jpg',
        downloadName: 'CGEWHO-Mohali-Completion-Certificate-Kanwarji.jpg',
        docRole: 'Completion Certificate',
      },
      {
        id: 'mohali-wo-2023',
        title: 'Work Order (31 March 2023)',
        subtitle: 'Ref: KCC/W.O./Mohali/Fri.(i) · 166 Flats (₹3.60 Cr ± 5%)',
        description: 'Original Work Order issued by Kanwarji Construction Co. for Cupboard, Modular Kitchen & TV Unit.',
        thumbSrc: '/documents/projects/additional-orders/kanwarji-mohali-work-order-2023-thumb.webp',
        documentSrc: '/documents/projects/additional-orders/kanwarji-mohali-work-order-2023.jpg',
        downloadName: 'CGEWHO-Mohali-Work-Order-31-Mar-2023.jpg',
        docRole: 'Work Order',
      },
    ],
  },
];

export const additionalPurchaseOrders: PurchaseOrderReferenceItem[] = [
  {
    id: 'po-mia-iiser-bhopal',
    issuingClient: 'MIA Construction Pvt. Ltd.',
    projectName: 'IISER College, Bhopal (M.P.)',
    documentType: 'Purchase Order',
    referenceNo: 'Ref: Quotation dated 07.02.2023',
    orderDate: '01 March 2023',
    orderValue: '₹2,64,41,440.00 (incl. 18% GST)',
    scopeSummary: 'Factory-made Modular Kitchen (6,400 sqft) and Modular Cupboard (8,700 sqft) with hardware & fittings.',
    document: {
      id: 'po-doc-mia',
      title: 'MIA Construction Pvt. Ltd. — IISER Bhopal Purchase Order',
      subtitle: 'Purchase Order dated 01 March 2023 (Site Phones Redacted)',
      description: 'Purchase order record (distinct from final certified completion value of ₹2,28,85,800).',
      thumbSrc: '/documents/projects/iiser-bhopal/mia-purchase-order-2023-thumb.webp',
      documentSrc: '/documents/projects/iiser-bhopal/mia-purchase-order-2023.jpg',
      downloadName: 'IISER-Bhopal-Purchase-Order-01-Mar-2023.jpg',
      docRole: 'Purchase Order',
    },
  },
  {
    id: 'po-kanwarji-aiims-jodhpur',
    issuingClient: 'Kanwarji Construction Co.',
    projectName: '88/96 Nos. Type-V Quarters, AIIMS Jodhpur',
    documentType: 'Purchase Order',
    referenceNo: 'KCC/P.O./Jodhpur/Fri.(i)',
    orderDate: '19 November 2021',
    orderValue: '₹6.00 Crore ± 10% (BOQ Order Estimate)',
    scopeSummary: 'Modular Cabinet, Modular Kitchen, Vanity counters, Sliding doors, and Wire Mesh Door across Type-V quarters.',
    document: {
      id: 'po-doc-kanwarji-aiims',
      title: 'Kanwarji Construction Co. — AIIMS Jodhpur Purchase Order',
      subtitle: 'Purchase Order dated 19 November 2021',
      description: 'Purchase order record (separate from final certified completion certificate value of ₹5,31,59,700).',
      thumbSrc: '/documents/projects/aiims-jodhpur/kanwarji-purchase-order-2021-thumb.webp',
      documentSrc: '/documents/projects/aiims-jodhpur/kanwarji-purchase-order-2021.jpg',
      downloadName: 'AIIMS-Jodhpur-Purchase-Order-19-Nov-2021.jpg',
      docRole: 'Purchase Order',
    },
  },
  {
    id: 'po-cemindia-kasturba-2026',
    issuingClient: 'Cemindia Projects Limited (formerly ITD Cementation India Limited)',
    projectName: 'Redevelopment of GPRA Colony, Phase-I, Kasturba Nagar, New Delhi',
    documentType: 'Purchase Order',
    referenceNo: 'PO No.: DSI/4200135631',
    orderDate: '05 January 2026',
    orderValue: '₹91,56,800.00',
    scopeSummary: 'Supply of 2nd Class Teak Wooden Door Frames (80 units, HSN 44182020).',
    document: {
      id: 'po-doc-cemindia',
      title: 'Cemindia Projects Ltd. — Kasturba Nagar Purchase Order (05 Jan 2026)',
      subtitle: 'PO No. DSI/4200135631 · 2nd Class Teak Wood Frames',
      description: 'Purchase order record for wooden door frame supply (creator staff name redacted).',
      thumbSrc: '/documents/projects/additional-orders/cemindia-kasturba-nagar-po-2026-thumb.webp',
      documentSrc: '/documents/projects/additional-orders/cemindia-kasturba-nagar-po-2026.jpg',
      downloadName: 'Cemindia-Kasturba-Nagar-PO-Jan-2026.jpg',
      docRole: 'Purchase Order',
    },
  },
  {
    id: 'po-itd-kasturba-2024',
    issuingClient: 'ITD Cementation India Limited',
    projectName: 'Redevelopment of GPRA Colony, Phase-I, Kasturba Nagar, New Delhi',
    documentType: 'Purchase Order',
    referenceNo: 'PO No.: DSI/4200108477',
    orderDate: '31 December 2024',
    orderValue: '₹80,12,200.00',
    scopeSummary: 'Supply of 70 M3 2nd Class Teak Wood Door Frames (12% moisture content spec, HSN 44182020).',
    document: {
      id: 'po-doc-itd',
      title: 'ITD Cementation India Ltd. — Kasturba Nagar Purchase Order (31 Dec 2024)',
      subtitle: 'PO No. DSI/4200108477 · 2nd Class Teak Wood Frames',
      description: 'Purchase order record for kiln-dried teak wood door frames (creator staff name redacted).',
      thumbSrc: '/documents/projects/additional-orders/itd-cementation-kasturba-po-2024-thumb.webp',
      documentSrc: '/documents/projects/additional-orders/itd-cementation-kasturba-po-2024.jpg',
      downloadName: 'ITD-Cementation-Kasturba-Nagar-PO-Dec-2024.jpg',
      docRole: 'Purchase Order',
    },
  },
  {
    id: 'wo-kamladityya-nicf-2021',
    issuingClient: 'Kamladityya Construction Pvt. Ltd.',
    projectName: 'NICF Project, Ghitorni, New Delhi',
    documentType: 'Work Order',
    referenceNo: 'Ref: KCPL/NICF/GHITORNI/WO/Ward robe Work/00958',
    orderDate: '20 January 2021',
    orderValue: 'Per Measured Execution (BOQ)',
    scopeSummary: 'Providing and fixing wardrobes in Type-II, III, IV & IV(spl) blocks using 18mm prelaminated board.',
    document: {
      id: 'wo-doc-kcpl',
      title: 'Kamladityya Construction Pvt. Ltd. — NICF Ghitorni Work Order (20 Jan 2021)',
      subtitle: 'Ref: KCPL/NICF/GHITORNI/WO/00958',
      description: 'Work order record for wardrobe execution at NICF Ghitorni (personal/3rd-party contact details redacted).',
      thumbSrc: '/documents/projects/additional-orders/kamladityya-nicf-ghitorni-wo-2021-thumb.webp',
      documentSrc: '/documents/projects/additional-orders/kamladityya-nicf-ghitorni-wo-2021.jpg',
      downloadName: 'Kamladityya-NICF-Ghitorni-Work-Order-2021.jpg',
      docRole: 'Work Order',
    },
  },
];

export const companyProfileDocument: DocumentPreviewItem = {
  id: 'nwi-company-profile-scope',
  title: 'NEELKANTH WOOD INDUSTRIES / NWI HOMES™ — Company Profile & Scope of Work',
  subtitle: 'Official Company Brochure Extract',
  description:
    'Supplied profile sheet detailing Why Choose Us pillars, 10-stage end-to-end Scope of Work workflow, MSME Udyam, and Mundka facility contact details.',
  thumbSrc: '/documents/company/nwi-company-profile-scope-thumb.webp',
  documentSrc: '/documents/company/nwi-company-profile-scope.jpg',
  downloadName: 'NWI-HOMES-Company-Profile-Scope-of-Work.jpg',
};

export const companyCertificates: CertificateRecord[] = [
  {
    id: 'iso-9001-2015',
    title: 'ISO 9001 : 2015 — Quality Management Systems',
    subtitle: 'Management System Certificate',
    issuingAuthority: 'Royal Assessments Pvt. Ltd. (EGAC Accredited CAB# 119012 · IAF Member)',
    certificateNumber: 'E20250219334',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe of Wooden and Steel Furniture.',
    description:
      'Quality Management Systems certification issued to Neelkanth Wood Industries at Ground Floor, Khasra No. 584, Village Hiran Kudna, New Delhi – 110041.',
    thumbSrc: '/documents/certifications/iso-9001-2015-thumb.webp',
    documentSrc: '/documents/certifications/iso-9001-2015.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-ISO-9001-2015.jpg',
    published: true,
  },
  {
    id: 'iso-14001-2015',
    title: 'ISO 14001 : 2015 — Environmental Management Systems',
    subtitle: 'Certificate of Compliance',
    issuingAuthority: 'Euroswiss Certification Inc. (GEAC PAC-GEAC-2401-102)',
    certificateNumber: 'ECI/2502/1239',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe of Wooden and Steel Furniture.',
    description:
      'Environmental Management Systems certificate issued to Neelkanth Wood Industries, Khasra No. 584, Village Hiran Kudna, New Delhi – 110041.',
    thumbSrc: '/documents/certifications/iso-14001-2015-thumb.webp',
    documentSrc: '/documents/certifications/iso-14001-2015.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-ISO-14001-2015.jpg',
    published: true,
  },
  {
    id: 'iso-45001-2018',
    title: 'ISO 45001 : 2018 — Occupational Health and Safety Management Systems',
    subtitle: 'Certificate of Compliance',
    issuingAuthority: 'Euroswiss Certification Inc. (GEAC PAC-GEAC-2401-102)',
    certificateNumber: 'ECI/2502/1240',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe of Wooden and Steel Furniture.',
    description:
      'Occupational Health and Safety Management Systems certification for modular kitchen, wardrobe, and furniture manufacturing.',
    thumbSrc: '/documents/certifications/iso-45001-2018-thumb.webp',
    documentSrc: '/documents/certifications/iso-45001-2018.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-ISO-45001-2018.jpg',
    published: true,
  },
  {
    id: 'iso-50001-2018',
    title: 'ISO 50001 : 2018 — Energy Management System',
    subtitle: 'Certificate of Compliance',
    issuingAuthority: 'U.S. Certification (IAB Accredited)',
    certificateNumber: 'US-NKWS-25-2624383',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe and All Kind of Wooden and Steel Furniture.',
    description:
      'Energy Management System compliance certificate for factory production operations.',
    thumbSrc: '/documents/certifications/iso-50001-2018-thumb.webp',
    documentSrc: '/documents/certifications/iso-50001-2018.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-ISO-50001-2018.jpg',
    published: true,
  },
  {
    id: 'ansi-bifma-e3-2012',
    title: 'ANSI / BIFMA E3-2012 — Sustainability Standard Compliance',
    subtitle: 'Certificate of Compliance',
    issuingAuthority: 'U.S. Certification (IAB Accredited)',
    certificateNumber: 'US-NKWS-25-2624386',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe and All Kind of Wooden and Steel Furniture.',
    description:
      'Certificate of Compliance assessed against ANSI/BIFMA E3-2012 furniture manufacturing criteria.',
    thumbSrc: '/documents/certifications/ansi-bifma-e3-2012-thumb.webp',
    documentSrc: '/documents/certifications/ansi-bifma-e3-2012.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-ANSI-BIFMA-E3-2012.jpg',
    published: true,
  },
  {
    id: 'green-griha',
    title: 'GREEN-GRIHA Compliance Certificate',
    subtitle: 'Certificate of Compliance',
    issuingAuthority: 'U.S. Certification (IAB Accredited)',
    certificateNumber: 'US-NKWS-25-2624382',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe and All Kind of Wooden and Steel Furniture.',
    description:
      'GREEN-GRIHA compliance certificate issued for modular woodwork and furniture fabrication.',
    thumbSrc: '/documents/certifications/green-griha-compliance-thumb.webp',
    documentSrc: '/documents/certifications/green-griha-compliance.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-GREEN-GRIHA.jpg',
    published: true,
  },
  {
    id: 'assured-green-guard',
    title: 'Assured Green Business (Green Guard) Compliance',
    subtitle: 'Low-Emitting Products & Materials Assessment',
    issuingAuthority: 'U.S. Certification (IAB Accredited)',
    certificateNumber: 'US-NKWS-25-2624385',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe and All Kind of Wooden and Steel Furniture.',
    description:
      'Compliance certificate covering low-emitting products and materials under stated institute standards.',
    thumbSrc: '/documents/certifications/green-guard-compliance-thumb.webp',
    documentSrc: '/documents/certifications/green-guard-compliance.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-Green-Guard.jpg',
    published: true,
  },
  {
    id: 'aiota-compliance',
    title: 'AIOTA Compliance Certificate',
    subtitle: 'All India Occupational Therapists’ Association Ergonomic Compliance',
    issuingAuthority: 'U.S. Certification (IAB Accredited)',
    certificateNumber: 'US-NKWS-25-2624384',
    issueDate: '26/02/2025',
    validUntil: '25/02/2028',
    scope: 'Manufacturing of Modular Kitchen & Wardrobe and All Kind of Wooden and Steel Furniture.',
    description:
      'Compliance certificate assessed for ergonomic furniture & cabinetry production.',
    thumbSrc: '/documents/certifications/aiota-compliance-thumb.webp',
    documentSrc: '/documents/certifications/aiota-compliance.jpg',
    downloadName: 'NWI-Neelkanth-Wood-Industries-AIOTA.jpg',
    published: true,
  },
];

export const tenderReferences: TenderReferenceItem[] = [
  {
    id: 'cpwd-president-estate',
    authority: 'Central Public Works Department (CPWD)',
    workTitle:
      'Redevelopment of Pocket-1 Schedule “A” President Estate, New Delhi (SH: Construction of 54 Nos. Type-II Quarters and development of external in lieu of 125 Nos. Type-I Quarters — Civil & Electrical Work)',
    referenceNumber: 'CPWD President Estate Project · Part A (Paired with Page 73 Item 65)',
    dateLabel: 'Supplied Tender Reference Document',
    description:
      'Supplied CPWD Notice Inviting Tender / Part-A preferred-materials extract referencing Pocket-1 Schedule “A” President Estate redevelopment in New Delhi, including OEM HDHMR Board reference on Page 73.',
    document: {
      id: 'doc-president-estate',
      title: 'CPWD — President Estate Redevelopment Cover Sheet',
      subtitle: 'Part A Reference Sheet',
      description: 'Original cover sheet for Redevelopment of Pocket-1 Schedule “A”, President Estate, New Delhi.',
      thumbSrc: '/documents/government-references/cpwd-president-estate-cover-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-president-estate-cover.jpg',
      downloadName: 'CPWD-President-Estate-Reference-Sheet.jpg',
    },
  },
  {
    id: 'nbcc-ilbs-vasant-kunj',
    authority: 'NBCC (India) Limited (SBG Office Redevelopment - II)',
    workTitle:
      'Supply, Installation, Testing and Commissioning of Factory Made Modular Kitchen, Wardrobe and Vanity at residential Quarters of ILBS, Vasant Kunj, New Delhi',
    referenceNumber: 'NBCC/SBG/Redev-II/ILBS/2024/05',
    dateLabel: '16.12.2024 (Online Submission up to 23.12.2024)',
    description:
      'Notice Inviting e-Tender issued by NBCC (India) Ltd. for SITC of Factory Made Modular Kitchen, Wardrobe, and Vanity at ILBS Vasant Kunj. Sensitive bank/payment/signature rows have been redacted from the preview image.',
    document: {
      id: 'doc-nbcc-ilbs',
      title: 'NBCC (India) Ltd. — ILBS Vasant Kunj NIT Reference',
      subtitle: 'NBCC/SBG/Redev-II/ILBS/2024/05 (Redacted Preview)',
      description:
        'Notice Inviting e-Tender extract (bank details, payment fees, and digital signature cleanly masked for privacy).',
      thumbSrc: '/documents/government-references/nbcc-ilbs-vasant-kunj-nit-thumb.webp',
      documentSrc: '/documents/government-references/nbcc-ilbs-vasant-kunj-nit.jpg',
      downloadName: 'NBCC-ILBS-Vasant-Kunj-NIT-Reference.jpg',
    },
  },
  {
    id: 'siddhartha-extension-pocket-a',
    authority: 'Notice Inviting e-Tender — South-East (B)M, New Delhi',
    workTitle:
      'A/R & M/O Residential Building at Siddhartha Extension Pocket-A, under Sub Division-III, South-East (B)M, New Delhi during 2025-26 (SH: Repairing, renovation and upgradation including provision of modular kitchen and wardrobes in 32 Nos. of flats)',
    referenceNumber: 'NIT NO: 41/South-East(B)M/New Delhi/2025-26 · T/S NO: 37/South-East (B)M/New Delhi/2025-26',
    dateLabel: '12.09.2025',
    description:
      'Notice Inviting e-Tender extract covering renovation and upgradation including modular kitchen and wardrobe scope for 32 residential flats at Siddhartha Extension Pocket-A, New Delhi.',
    document: {
      id: 'doc-siddhartha-extn',
      title: 'Siddhartha Extension Pocket-A — NIT 41/2025-26',
      subtitle: 'T/S No. 37 · Dated 12.09.2025 (Redacted Preview)',
      description: 'Original Notice Inviting e-Tender sheet for 32 residential flats (financial guarantee terms masked).',
      thumbSrc: '/documents/government-references/siddhartha-extension-nit-41-thumb.webp',
      documentSrc: '/documents/government-references/siddhartha-extension-nit-41.jpg',
      downloadName: 'Siddhartha-Extension-NIT-41-Reference.jpg',
    },
  },
  {
    id: 'cpwd-sector28-faridabad',
    authority: 'Central Public Works Department (CPWD) — Faridabad Project Division',
    workTitle:
      'Construction of 198 Nos. Staff Residential Quarters Type-II (96 Nos.), Type-III (102 Nos.) for Income Tax Departments at Sector-28, Faridabad, Haryana (SH: Providing and fixing wardrobes in bedrooms, modular kitchen cabinets, and miscellaneous works)',
    referenceNumber: 'NIT No: 05/CE-cum-ED/Gurugram/2026-27',
    dateLabel: 'Bid Submission Date: 21.07.2026',
    description:
      'CPWD Notice Inviting e-Tenders document extract for 198 staff quarters in Faridabad. Paired with supplied Approved Makes pages 84 and 90 (with officer contact & earnest money redacted).',
    document: {
      id: 'doc-faridabad',
      title: 'CPWD Sector-28, Faridabad — NIT 05/CE-cum-ED/Gurugram/2026-27',
      subtitle: '198 Staff Quarters Tender Reference (Redacted Preview)',
      description: 'NIT cover sheet for Sector-28, Faridabad project (earnest money & division phone/email masked).',
      thumbSrc: '/documents/government-references/cpwd-faridabad-sec28-nit-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-faridabad-sec28-nit.jpg',
      downloadName: 'CPWD-Faridabad-Sector28-NIT-Reference.jpg',
    },
  },
  {
    id: 'gk1-officers-flats',
    authority: 'Notice Inviting e-Tender — South-East (Bldg)M, Hauz Khas, New Delhi',
    workTitle:
      'A/R & M/O Delhi Govt. Officers Flats at G.K.-1, New Delhi during 2025-26 (SH: Misc. Renovation and Upgradation of various occupied/unoccupied flats at G.K.-1 Campus)',
    referenceNumber: 'NIT NO: 38/South-East(B)M/New Delhi/2025-26 · T/S NO: 35/South-East (B)M/New Delhi/2025-26',
    dateLabel: '01.09.2025',
    description:
      'Notice Inviting e-Tender extract covering renovation and upgradation works at Delhi Govt. Officers Flats Campus, Greater Kailash-I, New Delhi (deposit terms masked).',
    document: {
      id: 'doc-gk1',
      title: 'G.K.-1 Officers Flats, New Delhi — NIT 38/2025-26',
      subtitle: 'T/S No. 35 · Dated 01.09.2025 (Redacted Preview)',
      description: 'Original Notice Inviting e-Tender sheet for G.K.-1 residential flats campus.',
      thumbSrc: '/documents/government-references/gk1-officers-flats-nit-38-thumb.webp',
      documentSrc: '/documents/government-references/gk1-officers-flats-nit-38.jpg',
      downloadName: 'GK1-Officers-Flats-NIT-38-Reference.jpg',
    },
  },
  {
    id: 'cpwd-sriniwaspuri-gpra',
    authority: 'Central Public Works Department (CPWD) — New Delhi Project Zone',
    workTitle:
      'Redevelopment of GPRA colony at Sriniwaspuri, New Delhi (Package-III) — C/o 1220 nos. Type-IV residential quarters with single basement, podium, Police Station, Maternity Centre on EPC basis',
    referenceNumber: 'NIT No: 05/CE cum ED/NDPZ/NIT/2025-26 (Volume-I · Paired with Page 307 Item 150)',
    dateLabel: '2025-26 Tender Document',
    description:
      'Notice Inviting Bid cover page referencing the Sriniwaspuri GPRA Package-III tender, paired with supplied Page 307 approved makes for factory made wooden door frames.',
    document: {
      id: 'doc-sriniwaspuri',
      title: 'CPWD Sriniwaspuri Package-III — NIT 05/CE cum ED/NDPZ/NIT/2025-26',
      subtitle: 'Volume-I Notice Inviting Bid',
      description: 'Cover sheet for GPRA Colony Sriniwaspuri redevelopment tender document.',
      thumbSrc: '/documents/government-references/cpwd-sriniwaspuri-nit-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-sriniwaspuri-nit.jpg',
      downloadName: 'CPWD-Sriniwaspuri-NIT-05-Reference.jpg',
    },
  },
  {
    id: 'cpwd-hudco-place-2025',
    authority: 'Central Public Works Department (CPWD) — Delhi Circle-VI, Thyagraj Nagar, New Delhi',
    workTitle:
      'Repair work in HT Panel of Type-VI flats, repairing of platforms of Water Tanks, upgradation of Kitchen cabinet, bathrooms and other miscellaneous work in Transit Flats Type-IV, Type-V and Type-VI Flats, GPRA Hudco Place Extension and AGV Complex, New Delhi',
    referenceNumber: 'N.I.T. No.: 15/SE/DC-6/V-Divn/2025-26',
    dateLabel: '2025-26 Tender Document',
    description:
      'CPWD Delhi Circle-VI Notice Inviting Tender sheet referencing residential transit flat kitchen cabinet & bathroom upgradation works (earnest money masked).',
    document: {
      id: 'doc-hudco-15',
      title: 'CPWD Hudco Place Extension & AGV Complex — NIT 15/SE/DC-6/V-Divn/2025-26',
      subtitle: 'Delhi Circle-VI Tender Sheet (Redacted Preview)',
      description: 'Notice Inviting Tender sheet for GPRA Hudco Place Extension & AGV Complex flats.',
      thumbSrc: '/documents/government-references/cpwd-hudco-place-nit-15-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-hudco-place-nit-15.jpg',
      downloadName: 'CPWD-Hudco-Place-NIT-15-Reference.jpg',
    },
  },
  {
    id: 'cpwd-hudco-place-2026',
    authority: 'Central Public Works Department (CPWD) — Delhi Circle-VI, Thyagraj Nagar, New Delhi',
    workTitle:
      'Upgradation of Type-VI, Type-IV(S), Type-V(B) and Transit Flats at Hudco Place Extension, New Delhi (SH: Civil & Electrical Works)',
    referenceNumber: 'N.I.T. No.: 25/SE/DC-6/V-Divn/2026-27',
    dateLabel: '2026-27 Tender Document',
    description:
      'CPWD Delhi Circle-VI Notice Inviting Tender sheet for residential flat upgradation at Hudco Place Extension, New Delhi (earnest money masked).',
    document: {
      id: 'doc-hudco-25',
      title: 'CPWD Hudco Place Extension — NIT 25/SE/DC-6/V-Divn/2026-27',
      subtitle: 'Delhi Circle-VI Tender Sheet (Redacted Preview)',
      description: 'Notice Inviting Tender sheet for Hudco Place Extension residential flat upgradation.',
      thumbSrc: '/documents/government-references/cpwd-hudco-place-nit-25-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-hudco-place-nit-25.jpg',
      downloadName: 'CPWD-Hudco-Place-NIT-25-Reference.jpg',
    },
  },
];

export const approvedMakesReferences: ApprovedMakeReferenceItem[] = [
  {
    id: 'ref-hdhmr-president-estate',
    category: 'HDHMR Boards',
    materialProductTitle: 'Item 65 — High Density High Moisture Resistant Board',
    sourceDocument: 'CPWD President Estate Redevelopment (Pocket-1 Schedule “A”, New Delhi) — List of Preferred Materials/Brands',
    pageReference: 'Page 73, Item 65',
    exactWording: 'HIGH DENSITY HIGH MOISTURE RESISTANT BOARD — OEM GODREJ, INFURGO INTERIOR, NEELKANTH, COSTAWOOD',
    document: {
      id: 'doc-p73',
      title: 'Preferred Materials List — Page 73 (Item 65: HDHMR Board)',
      subtitle: 'SE President Estate Project, CPWD, New Delhi',
      description: 'Original page 73 listing NEELKANTH alongside listed OEMs under Item 65 (HDHMR Board).',
      thumbSrc: '/documents/government-references/cpwd-president-estate-hdhmr-p73-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-president-estate-hdhmr-p73.jpg',
      downloadName: 'Approved-Makes-President-Estate-Page-73.jpg',
    },
  },
  {
    id: 'ref-wpc-misc-p78',
    category: 'WPC / Doors / Windows / Frames',
    materialProductTitle: 'Miscellaneous Items — WPC / Doors / Windows / Frame / Modular Kitchen / Cupboard / HDHMR Board',
    sourceDocument: 'Supplied Tender Specification — Miscellaneous Items Table (124 Pages)',
    pageReference: 'Page 78 of 124',
    exactWording:
      'WPC/DOORS/WINDOWS/FRAME/MODULAR KITCHEN/CUPBOARD/HDHMR BOARD. — Plastking & Treelife (ADG Letter No. 23(8)ADG(Proj)/PWD/2024/87-E dated: 01.02.2024 (For 2 years). Neelkanth Wood Industries.',
    document: {
      id: 'doc-p78-wpc',
      title: 'Miscellaneous Items Approved Makes — Page 78 of 124',
      subtitle: 'WPC / Doors / Frames / Modular Kitchen / Cupboard / HDHMR',
      description: 'Source specification page 78 explicitly mentioning Neelkanth Wood Industries.',
      thumbSrc: '/documents/government-references/misc-items-hdhmr-p78-thumb.webp',
      documentSrc: '/documents/government-references/misc-items-hdhmr-p78.jpg',
      downloadName: 'Approved-Makes-Miscellaneous-Items-Page-78.jpg',
    },
  },
  {
    id: 'ref-kitchen-cupboard-p78',
    category: 'Modular Kitchen / Cupboards',
    materialProductTitle: 'Modular Kitchen / Cupboard / HDHMR Board Entry (Miscellaneous Items Clause)',
    sourceDocument: 'Supplied Tender Specification — Miscellaneous Items Table (124 Pages)',
    pageReference: 'Page 78 of 124',
    exactWording:
      'WPC/DOORS/WINDOWS/FRAME/MODULAR KITCHEN/CUPBOARD/HDHMR BOARD. — ... ADG Letter No. 23(8)ADG(Proj)/PWD/2024/87-E dated: 01.02.2024 (For 2 years). Neelkanth Wood Industries.',
    document: {
      id: 'doc-p78-kitchen',
      title: 'Modular Kitchen & Cupboard Clause — Page 78 of 124',
      subtitle: 'Source Document Reference',
      description: 'Page 78 clause referencing Neelkanth Wood Industries under Modular Kitchen / Cupboard / HDHMR Board.',
      thumbSrc: '/documents/government-references/misc-items-hdhmr-p78-thumb.webp',
      documentSrc: '/documents/government-references/misc-items-hdhmr-p78.jpg',
      downloadName: 'Approved-Makes-Miscellaneous-Items-Page-78.jpg',
    },
  },
  {
    id: 'ref-wooden-door-frames-p90',
    category: 'Wooden Door Frames and Shutters',
    materialProductTitle: 'Section 10.0 (vii) — Factory Made Wooden Door Frames & Shutter (Except Flush Door)',
    sourceDocument: 'CPWD Sector-28, Faridabad NIT (05/CE-cum-ED/Gurugram/2026-27) — Section 10.0 Doors / Windows / Wood work / Furniture',
    pageReference: 'Page 90, Section 10.0 (vii)',
    exactWording:
      'Factory made wooden Door Frames & Shutter (Except Flush door) — D S Doors, Duro, Ambika Wood, Shreeji Woodcraft, SM Corporation, Jayna, Neelkanth wood industries',
    document: {
      id: 'doc-p90',
      title: 'Approved Makes — Page 90, Section 10.0 (vii)',
      subtitle: 'Factory Made Wooden Door Frames & Shutter',
      description: 'Section 10.0 Doors / Windows / Wood work / Furniture listing Neelkanth wood industries.',
      thumbSrc: '/documents/government-references/cpwd-faridabad-approved-makes-p90-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-faridabad-approved-makes-p90.jpg',
      downloadName: 'Approved-Makes-Faridabad-Page-90.jpg',
    },
  },
  {
    id: 'ref-wooden-door-frames-p307',
    category: 'Wooden Door Frames and Shutters',
    materialProductTitle: 'Item 150 — Factory Made Wooden Door Frames',
    sourceDocument: 'CPWD Sriniwaspuri Redevelopment NIT (05/CE cum ED/NDPZ/NIT/2025-26)',
    pageReference: 'Page 307, Item 150',
    exactWording: '150 · Factory made wooden door frames · JAIN WOOD INDUSTRIES/ NEELKANTH/ NORTH AVENUE',
    document: {
      id: 'doc-p307',
      title: 'Approved Makes — Page 307, Item 150',
      subtitle: 'Factory Made Wooden Door Frames',
      description: 'Page 307 specification listing NEELKANTH for factory made wooden door frames.',
      thumbSrc: '/documents/government-references/cpwd-sriniwaspuri-door-frames-p307-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-sriniwaspuri-door-frames-p307.jpg',
      downloadName: 'Approved-Makes-Sriniwaspuri-Page-307.jpg',
    },
  },
  {
    id: 'ref-oem-kitchen-wardrobe-p84',
    category: 'Modular Kitchen and Wardrobe OEM References',
    materialProductTitle: 'Clause 3.3.6 — Approved Makes (OEM for Modular Kitchen System and Wardrobe)',
    sourceDocument: 'CPWD Sector-28, Faridabad NIT (05/CE-cum-ED/Gurugram/2026-27) — Special Conditions & Approved Makes',
    pageReference: 'Page 84, Clause 3.3.6',
    exactWording:
      'Approved Makes: - The OEM for modular kitchen system and wardrobe shall be from any of the following approved makes or equivalent approved by the Engineer-in-Charge: Godrej Interio, Durian, Sleek by Asian Paints, Brown crust, Neelkanth wood industries, Rajdhani Furniture Pvt. Ltd.',
    document: {
      id: 'doc-p84',
      title: 'Contract Clause 3.3.6 & 3.6 — Page 84',
      subtitle: 'Modular Kitchen & Wardrobe OEM + Quality/Warranty Clause',
      description:
        'Clause 3.3.6 naming Neelkanth wood industries among OEM makes for modular kitchen systems and wardrobes, alongside billing quality documentation and contract-specific Clause 3.6 warranty text.',
      thumbSrc: '/documents/government-references/cpwd-faridabad-clause-336-p84-thumb.webp',
      documentSrc: '/documents/government-references/cpwd-faridabad-clause-336-p84.jpg',
      downloadName: 'Approved-Makes-And-Warranty-Clause-Page-84.jpg',
    },
  },
];

export const qualityDocumentationRequirements = [
  {
    code: 'QA-01',
    title: 'Original Purchase Invoices, Bills & Vouchers',
    detail: 'Traceable material procurement records verifying batch origin and board/hardware specifications for institutional RA bill audits.',
  },
  {
    code: 'QA-02',
    title: 'Manufacturer’s Test Certificates (MTC) for HDHMR Boards',
    detail: 'Technical density, moisture-resistance, and bonding conformity reports accompanying core sheet consignments.',
  },
  {
    code: 'QA-03',
    title: 'OEM Work Orders & Invoices',
    detail: 'Documented OEM factory fabrication orders and dispatch invoices establishing authentic plant production.',
  },
  {
    code: 'QA-04',
    title: 'Manufacturer’s Warranty Certificates',
    detail: 'Written manufacturer warranty records per agreed project scope and contract schedule.',
  },
  {
    code: 'QA-05',
    title: 'BIS Certification / Test Certificates',
    detail: 'Relevant Bureau of Indian Standards (BIS) compliance marks or third-party lab test reports where applicable to specified materials.',
  },
];

export const qualityClauseDocument: DocumentPreviewItem = {
  id: 'doc-quality-p84',
  title: 'Supply Documentation, Execution & Contract Warranty Clauses (Page 84)',
  subtitle: 'Reference Document Extract — Clauses 3.3.6, 3.4, 3.5 & 3.6',
  description:
    'Supplied specification page detailing required RA bill quality documentation (purchase invoices, HDHMR MTCs, OEM work orders, BIS test certificates) and contract-specific 5-year warranty obligations applicable specifically to the referenced Faridabad tender work.',
  thumbSrc: '/documents/quality/ra-bill-quality-warranty-clauses-p84-thumb.webp',
  documentSrc: '/documents/quality/ra-bill-quality-warranty-clauses-p84.jpg',
  downloadName: 'NWI-Quality-Documentation-Clause-Page-84.jpg',
};
