import type { CategoryKey, CategoryMeta, FaqItem, HighlightCard, ImportantLink, PopularLinkItem, PortalItem } from '../types';

export const CHANNEL_LINKS = {
  whatsapp: 'https://whatsapp.com/channel/0029VaAbQf01NCrYADMLt00L',
  telegram: 'https://t.me/SarkariExam_info',
  x: 'https://x.com/CmSarkariresult',
  instagram: 'https://www.instagram.com/sarkariresult.com.cm_',
  facebook: 'https://www.facebook.com/SarkariResult.com.cmOfficial/',
  youtube: 'https://www.youtube.com/@SarkariExam07',
  mobileApp: 'https://play.google.com/store/apps/details?id=com.vinod.sarkarinaukri&hl=en_IN',
  tools: 'https://sarkariresulttools.net/',
};

export const CATEGORY_META: Record<CategoryKey, CategoryMeta> = {
  results: {
    key: 'results',
    label: 'Results',
    shortLabel: 'Results',
    description: 'Latest exam results, typing test merit lists, score cards, and final selection lists across Central and State commissions.',
    ctaLabel: 'Check Result',
  },
  'admit-cards': {
    key: 'admit-cards',
    label: 'Admit Cards',
    shortLabel: 'Admit Cards',
    description: 'Download hall tickets, exam city intimation slips, PMT schedules, and revised exam date notices.',
    ctaLabel: 'Download Admit Card',
  },
  'latest-jobs': {
    key: 'latest-jobs',
    label: 'Latest Jobs',
    shortLabel: 'Latest Jobs',
    description: 'Active online forms and recruitment notifications for Police, Railways, Defence, Banking, Insurance, and State PSC vacancies.',
    ctaLabel: 'Apply Online',
  },
  'answer-key': {
    key: 'answer-key',
    label: 'Answer Key',
    shortLabel: 'Answer Key',
    description: 'Provisional and final answer keys, response sheets, and objection window notifications for recent examinations.',
    ctaLabel: 'View Answer Key',
  },
  documents: {
    key: 'documents',
    label: 'Documents',
    shortLabel: 'Documents',
    description: 'Citizen identity services, certificate verification, scholarships, OTR registration, and online land records.',
    ctaLabel: 'Open Service Guide',
  },
  admission: {
    key: 'admission',
    label: 'Admission',
    shortLabel: 'Admission',
    description: 'Entrance exam online forms, counselling schedules, school admissions, and scholarship portals for 2026–2027.',
    ctaLabel: 'Apply for Admission',
  },
  'iti-jobs': {
    key: 'iti-jobs',
    label: '10th/ITI Jobs',
    shortLabel: '10th/ITI Jobs',
    description: 'Matriculation, ITI trade, apprentice, and technical recruitment drives across Railways, PSUs, and State Boards.',
    ctaLabel: 'View Vacancy',
  },
  'outsourcing-jobs': {
    key: 'outsourcing-jobs',
    label: 'Outsourcing Jobs',
    shortLabel: 'Outsourcing Jobs',
    description: 'District-wise ECCE educator, conductor, and contractual Sewayojan recruitment notices across Uttar Pradesh.',
    ctaLabel: 'View Notice',
  },
  syllabus: {
    key: 'syllabus',
    label: 'Syllabus',
    shortLabel: 'Syllabus',
    description: 'Exam patterns, subject-wise syllabus outlines, and preparation notices for major competitive exams.',
    ctaLabel: 'View Syllabus',
  },
};

export const CATEGORY_ORDER: CategoryKey[] = [
  'results',
  'admit-cards',
  'latest-jobs',
  'answer-key',
  'documents',
  'admission',
  'iti-jobs',
  'outsourcing-jobs',
  'syllabus',
];

function inferOrgAndSite(title: string): { org: string; site: string; scope: string } {
  const t = title.toLowerCase();
  if (t.includes('upsssc')) return { org: 'UPSSSC (Uttar Pradesh Subordinate Services Selection Commission)', site: 'https://upsssc.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('upessc') || t.includes('up tgt') || t.includes('up pgt')) return { org: 'UPESSC (Uttar Pradesh Education Service Selection Commission)', site: 'https://upessc.up.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('up police') || t.includes('upprpb')) return { org: 'UPPRPB (Uttar Pradesh Police Recruitment & Promotion Board)', site: 'https://uppbpb.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('uppsc')) return { org: 'UPPSC (Uttar Pradesh Public Service Commission)', site: 'https://uppsc.up.nic.in', scope: 'Uttar Pradesh' };
  if (t.includes('upsrtc')) return { org: 'UPSRTC (Uttar Pradesh State Road Transport Corporation)', site: 'https://upsrtc.up.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('upcisb')) return { org: 'UP Cooperative Institutional Service Board (UPCISB)', site: 'https://upsevamandal.org', scope: 'Uttar Pradesh' };
  if (t.includes('uptet')) return { org: 'Uttar Pradesh Exam Regulatory Authority', site: 'https://updeled.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('jeecup') || t.includes('polytechnic')) return { org: 'JEECUP (Joint Entrance Examination Council, UP)', site: 'https://jeecup.admissions.nic.in', scope: 'Uttar Pradesh' };
  if (t.includes('up scholarship')) return { org: 'Social Welfare Department, Uttar Pradesh', site: 'https://scholarship.up.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('up rte')) return { org: 'Basic Education Department, Uttar Pradesh', site: 'https://rte25.upsdc.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('up dakhil')) return { org: 'Board of Revenue, Uttar Pradesh (Bhulekh)', site: 'https://vaad.up.nic.in', scope: 'Uttar Pradesh' };
  if (t.includes('ecce educator')) return { org: 'UP Sewayojan & Basic Education Department', site: 'https://sewayojan.up.nic.in', scope: 'Uttar Pradesh' };
  if (t.includes('up income')) return { org: 'eDistrict Uttar Pradesh', site: 'https://edistrict.up.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('up tablet') || t.includes('kamal yojana')) return { org: 'Government of Uttar Pradesh', site: 'https://up.gov.in', scope: 'Uttar Pradesh' };
  if (t.includes('rrb') || t.includes('rrc') || t.includes('rcf kapurthala')) return { org: 'Indian Railways (RRB / RRC)', site: 'https://indianrailways.gov.in', scope: 'All India' };
  if (t.includes('ssc')) return { org: 'Staff Selection Commission (SSC)', site: 'https://ssc.gov.in', scope: 'All India' };
  if (t.includes('upsc')) return { org: 'Union Public Service Commission (UPSC)', site: 'https://upsc.gov.in', scope: 'All India' };
  if (t.includes('bpsc')) return { org: 'Bihar Public Service Commission (BPSC)', site: 'https://bpsc.bih.nic.in', scope: 'Bihar' };
  if (t.includes('bseb') || t.includes('bihar board')) return { org: 'Bihar School Examination Board (BSEB)', site: 'https://biharboardonline.bihar.gov.in', scope: 'Bihar' };
  if (t.includes('bcece') || t.includes('bihar iti')) return { org: 'BCECE Board, Bihar', site: 'https://bceceboard.bihar.gov.in', scope: 'Bihar' };
  if (t.includes('bihar income')) return { org: 'RTPS Bihar (ServicePlus)', site: 'https://serviceonline.bihar.gov.in', scope: 'Bihar' };
  if (t.includes('bihar dakhil')) return { org: 'Revenue & Land Reforms Dept, Bihar', site: 'https://biharbhumi.bihar.gov.in', scope: 'Bihar' };
  if (t.includes('nta') || t.includes('cuet') || t.includes('jee mains') || t.includes('cmat') || t.includes('aissee')) return { org: 'National Testing Agency (NTA)', site: 'https://nta.ac.in', scope: 'All India' };
  if (t.includes('ctet')) return { org: 'Central Board of Secondary Education (CBSE)', site: 'https://ctet.nic.in', scope: 'All India' };
  if (t.includes('ibps')) return { org: 'Institute of Banking Personnel Selection (IBPS)', site: 'https://ibps.in', scope: 'All India' };
  if (t.includes('isro')) return { org: 'Indian Space Research Organisation (ISRO)', site: 'https://isro.gov.in', scope: 'All India' };
  if (t.includes('cisf')) return { org: 'Central Industrial Security Force (CISF)', site: 'https://cisfrectt.cisf.gov.in', scope: 'All India' };
  if (t.includes('bsf')) return { org: 'Border Security Force (BSF)', site: 'https://rectt.bsf.gov.in', scope: 'All India' };
  if (t.includes('crpf')) return { org: 'Central Reserve Police Force (CRPF)', site: 'https://rect.crpf.gov.in', scope: 'All India' };
  if (t.includes('itbp')) return { org: 'Indo-Tibetan Border Police Force (ITBP)', site: 'https://recruitment.itbpolice.nic.in', scope: 'All India' };
  if (t.includes('assam rifles')) return { org: 'Directorate General Assam Rifles', site: 'https://assamrifles.gov.in', scope: 'All India' };
  if (t.includes('indian navy')) return { org: 'Indian Navy Recruitment', site: 'https://joinindiannavy.gov.in', scope: 'All India' };
  if (t.includes('indian army')) return { org: 'Indian Army Recruitment', site: 'https://joinindianarmy.nic.in', scope: 'All India' };
  if (t.includes('mpesb') || t.includes('mp police')) return { org: 'Madhya Pradesh Employees Selection Board (MPESB)', site: 'https://esb.mp.gov.in', scope: 'Madhya Pradesh' };
  if (t.includes('mppsc')) return { org: 'Madhya Pradesh Public Service Commission (MPPSC)', site: 'https://mppsc.mp.gov.in', scope: 'Madhya Pradesh' };
  if (t.includes('haryana') || t.includes('hssc') || t.includes('htet')) return { org: 'Haryana Staff Selection Commission / BSEH', site: 'https://hssc.gov.in', scope: 'Haryana' };
  if (t.includes('rpsc')) return { org: 'Rajasthan Public Service Commission (RPSC)', site: 'https://rpsc.rajasthan.gov.in', scope: 'Rajasthan' };
  if (t.includes('rssb') || t.includes('rajasthan')) return { org: 'Rajasthan Staff Selection Board / Social Justice Dept', site: 'https://rsmssb.rajasthan.gov.in', scope: 'Rajasthan' };
  if (t.includes('rrvunl')) return { org: 'Rajasthan Rajya Vidyut Utpadan Nigam Ltd (RRVUNL)', site: 'https://energy.rajasthan.gov.in', scope: 'Rajasthan' };
  if (t.includes('ukpsc')) return { org: 'Uttarakhand Public Service Commission (UKPSC)', site: 'https://psc.uk.gov.in', scope: 'Uttarakhand' };
  if (t.includes('uksssc')) return { org: 'Uttarakhand Subordinate Service Selection Commission', site: 'https://sssc.uk.gov.in', scope: 'Uttarakhand' };
  if (t.includes('jssc') || t.includes('jhtet')) return { org: 'Jharkhand Staff Selection Commission / JAC', site: 'https://jssc.nic.in', scope: 'Jharkhand' };
  if (t.includes('delhi high court')) return { org: 'High Court of Delhi', site: 'https://delhihighcourt.nic.in', scope: 'Delhi' };
  if (t.includes('allahabad')) return { org: 'High Court of Judicature at Allahabad', site: 'https://allahabadhighcourt.in', scope: 'Uttar Pradesh' };
  if (t.includes('supreme court')) return { org: 'Supreme Court of India', site: 'https://sci.gov.in', scope: 'All India' };
  if (t.includes('ongc')) return { org: 'Oil and Natural Gas Corporation (ONGC)', site: 'https://ongcindia.com', scope: 'All India' };
  if (t.includes('pgcil')) return { org: 'Power Grid Corporation of India (PGCIL)', site: 'https://powergrid.in', scope: 'All India' };
  if (t.includes('ncl')) return { org: 'Northern Coalfields Limited (NCL)', site: 'https://nclcil.in', scope: 'All India' };
  if (t.includes('sidbi')) return { org: 'Small Industries Development Bank of India (SIDBI)', site: 'https://sidbi.in', scope: 'All India' };
  if (t.includes('bank of baroda')) return { org: 'Bank of Baroda', site: 'https://bankofbaroda.in', scope: 'All India' };
  if (t.includes('uiic')) return { org: 'United India Insurance Company (UIIC)', site: 'https://uiic.co.in', scope: 'All India' };
  if (t.includes('oicl')) return { org: 'Oriental Insurance Company Limited (OICL)', site: 'https://orientalinsurance.org.in', scope: 'All India' };
  if (t.includes('lic hfl')) return { org: 'LIC Housing Finance Limited', site: 'https://lichousing.com', scope: 'All India' };
  if (t.includes('ippb')) return { org: 'India Post Payments Bank (IPPB)', site: 'https://ippbonline.com', scope: 'All India' };
  if (t.includes('pspcl')) return { org: 'Punjab State Power Corporation Ltd (PSPCL)', site: 'https://pspcl.in', scope: 'Punjab' };
  if (t.includes('nielit')) return { org: 'National Institute of Electronics & IT (NIELIT)', site: 'https://student.nielit.gov.in', scope: 'All India' };
  if (t.includes('aadhar')) return { org: 'UIDAI (Unique Identification Authority of India)', site: 'https://myaadhaar.uidai.gov.in', scope: 'All India' };
  if (t.includes('pan card')) return { org: 'Income Tax Department / Protean & UTIITSL', site: 'https://onlineservices.nsdl.com', scope: 'All India' };
  if (t.includes('voter id')) return { org: 'Election Commission of India (NVSP)', site: 'https://voters.eci.gov.in', scope: 'All India' };
  if (t.includes('kvs')) return { org: 'Kendriya Vidyalaya Sangathan (KVS)', site: 'https://kvsonlineadmission.kvs.gov.in', scope: 'All India' };
  if (t.includes('aai')) return { org: 'Airports Authority of India (AAI)', site: 'https://aai.aero', scope: 'All India' };
  if (t.includes('nbems')) return { org: 'National Board of Examinations in Medical Sciences', site: 'https://natboard.edu.in', scope: 'All India' };
  if (t.includes('asrb')) return { org: 'Agricultural Scientists Recruitment Board (ASRB)', site: 'https://asrb.org.in', scope: 'All India' };
  if (t.includes('odisha')) return { org: 'WCD Department, Government of Odisha', site: 'https://engagement-awc.odisha.gov.in', scope: 'Odisha' };
  if (t.includes('delhi laxmi')) return { org: 'Government of NCT of Delhi', site: 'https://delhi.gov.in', scope: 'Delhi' };
  return { org: 'Concerned Recruitment Board / Department', site: 'https://india.gov.in', scope: 'All India' };
}

function buildSteps(category: CategoryKey, org: string): string[] {
  if (category === 'results') {
    return [
      `Visit the official website of ${org} using the reference link below.`,
      'Open the "Results / Merit List" section on the homepage.',
      'Click on the relevant examination link and enter your Roll Number / Registration Number and Date of Birth.',
      'Download the result PDF or scorecard and take a clear printout for document verification.',
    ];
  }
  if (category === 'admit-cards') {
    return [
      `Navigate to the official portal of ${org}.`,
      'Select the "Admit Card / Exam City Details" tab.',
      'Log in with your Registration Number, Password, or Date of Birth and captcha code.',
      'Verify exam center address, reporting time, and photo ID instructions before printing.',
    ];
  }
  if (category === 'answer-key') {
    return [
      `Open the official portal of ${org}.`,
      'Locate the "Answer Key / Objection Tracker" link for the exam.',
      'Enter your credentials to view your response sheet and official question key.',
      'Submit any supported objection before the official closing window if applicable.',
    ];
  }
  if (category === 'documents') {
    return [
      `Go to the official citizen service portal of ${org}.`,
      'Select the required registration, correction, download, or online verification option.',
      'Keep supporting identity/address documents and mobile number linked for OTP verification.',
      'Save the acknowledgement receipt number to track your application status.',
    ];
  }
  if (category === 'syllabus') {
    return [
      `Open the official examination notice published by ${org}.`,
      'Check the stage-wise exam pattern, duration, marking scheme, and negative marking rules.',
      'Review subject-wise topics thoroughly and prioritize high-weightage areas.',
      'Save a copy of the official syllabus PDF for structured daily revision.',
    ];
  }
  return [
    `Read the full official notification issued by ${org} carefully before applying.`,
    'Check eligibility criteria, age limits, reservation rules, and required document formats.',
    'Complete registration, upload scanned photograph & signature, and fill academic details accurately.',
    'Pay the prescribed application fee online (if applicable) and print the final submitted form.',
  ];
}

function buildSelection(category: CategoryKey, title: string): string[] {
  const t = title.toLowerCase();
  if (t.includes('constable') || t.includes('si ') || t.includes('bsf') || t.includes('cisf') || t.includes('crpf') || t.includes('itbp')) {
    return ['Written Examination (CBT / OMR)', 'Physical Measurement & Efficiency Test (PMT / PET)', 'Document Verification & Medical Examination'];
  }
  if (t.includes('apprentice')) {
    return ['Merit List Based on 10th / ITI Marks', 'Document Verification', 'Medical Fitness Check'];
  }
  if (t.includes('typing') || t.includes('stenographer') || t.includes('clerk') || t.includes('junior assistant')) {
    return ['Written Examination', 'Skill / Typing / Shorthand Test', 'Document Verification'];
  }
  if (t.includes('teacher') || t.includes('tgt') || t.includes('pgt') || t.includes('tet') || t.includes('deled')) {
    return ['Written Examination', 'Merit / Counselling', 'Document Verification'];
  }
  if (category === 'admission') {
    return ['Entrance Test / Merit Shortlisting', 'Online Counselling & Choice Filling', 'Seat Allotment & Admission'];
  }
  if (category === 'documents') {
    return ['Online Application / e-KYC Verification', 'Department Scrutiny', 'Certificate / Service Issuance'];
  }
  return ['Preliminary / Written Examination (CBT)', 'Main Exam / Skill Test (as notified)', 'Document Verification & Final Merit'];
}

interface RawSeed {
  id: string;
  title: string;
  category: CategoryKey;
  postDate: string;
  lastDate?: string;
  examDate?: string;
  vacancies?: string;
  qualification?: string;
  statusTag?: string;
}

function buildSourceUrl(id: string): string {
  if (id === 'nta-ugc-net-december-2026-res') {
    return 'https://sarkariresult.com.cm/nta-ugc-net-december-2026-2/';
  }
  const slug = id.replace(/-(res|adm|job|syl)$/, '');
  return `https://sarkariresult.com.cm/${slug}/`;
}

function buildImportantLinks(
  category: CategoryKey,
  officialSite: string,
  sourceUrl: string,
  title: string,
): ImportantLink[] {
  const lower = title.toLowerCase();

  if (category === 'results') {
    return [
      { label: 'Download Result / Merit List', linkText: 'Click Here', url: officialSite, highlightColor: 'red' },
      { label: 'Download Score Card / Marks', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
      { label: 'Check Official Notice & Cut-Off', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
      { label: 'Join WhatsApp Channel', linkText: 'Join Now', url: CHANNEL_LINKS.whatsapp, highlightColor: 'green' },
      { label: 'Join Telegram Channel', linkText: 'Join Now', url: CHANNEL_LINKS.telegram, highlightColor: 'blue' },
      { label: 'Official Website', linkText: 'Click Here', url: officialSite, highlightColor: 'navy' },
    ];
  }

  if (category === 'admit-cards') {
    const isCity = lower.includes('city');
    const isDate = lower.includes('exam date') || lower.includes('schedule');
    return [
      {
        label: isCity ? 'Check Exam City Details' : isDate ? 'Download Exam Date Notice' : 'Download Admit Card',
        linkText: 'Click Here',
        url: officialSite,
        highlightColor: 'red',
      },
      { label: 'Direct Admit Card / Full Details Link', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
      { label: 'Download Exam Instructions', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
      { label: 'Join WhatsApp Channel', linkText: 'Join Now', url: CHANNEL_LINKS.whatsapp, highlightColor: 'green' },
      { label: 'Join Telegram Channel', linkText: 'Join Now', url: CHANNEL_LINKS.telegram, highlightColor: 'blue' },
      { label: 'Official Website', linkText: 'Click Here', url: officialSite, highlightColor: 'navy' },
    ];
  }

  if (category === 'answer-key') {
    return [
      { label: 'Download Answer Key / Response Sheet', linkText: 'Click Here', url: officialSite, highlightColor: 'red' },
      { label: 'Objection Link & Full Notice', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
      { label: 'Join WhatsApp Channel', linkText: 'Join Now', url: CHANNEL_LINKS.whatsapp, highlightColor: 'green' },
      { label: 'Join Telegram Channel', linkText: 'Join Now', url: CHANNEL_LINKS.telegram, highlightColor: 'blue' },
      { label: 'Official Website', linkText: 'Click Here', url: officialSite, highlightColor: 'navy' },
    ];
  }

  if (category === 'documents') {
    return [
      { label: 'Online Apply / Registration Portal', linkText: 'Click Here', url: officialSite, highlightColor: 'red' },
      { label: 'Check Status / Download / Verify', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
      { label: 'Join WhatsApp Channel', linkText: 'Join Now', url: CHANNEL_LINKS.whatsapp, highlightColor: 'green' },
      { label: 'Official Website', linkText: 'Click Here', url: officialSite, highlightColor: 'navy' },
    ];
  }

  if (category === 'syllabus') {
    return [
      { label: 'Download Official Syllabus / Pattern', linkText: 'Click Here', url: sourceUrl, highlightColor: 'red' },
      { label: 'Official Department Portal', linkText: 'Click Here', url: officialSite, highlightColor: 'blue' },
      { label: 'Join WhatsApp Channel', linkText: 'Join Now', url: CHANNEL_LINKS.whatsapp, highlightColor: 'green' },
      { label: 'Join Telegram Channel', linkText: 'Join Now', url: CHANNEL_LINKS.telegram, highlightColor: 'blue' },
      { label: 'Official Website', linkText: 'Click Here', url: officialSite, highlightColor: 'navy' },
    ];
  }

  return [
    { label: 'Apply Online (Registration / Login)', linkText: 'Click Here', url: officialSite, highlightColor: 'red' },
    { label: 'Download Official Notification & Full Details', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
    { label: 'Candidate Portal / Check Form Status', linkText: 'Click Here', url: sourceUrl, highlightColor: 'blue' },
    { label: 'Join WhatsApp Channel', linkText: 'Join Now', url: CHANNEL_LINKS.whatsapp, highlightColor: 'green' },
    { label: 'Join Telegram Channel', linkText: 'Join Now', url: CHANNEL_LINKS.telegram, highlightColor: 'blue' },
    { label: 'Official Website', linkText: 'Click Here', url: officialSite, highlightColor: 'navy' },
  ];
}

function hydrate(seed: RawSeed): PortalItem {
  const { org, site, scope } = inferOrgAndSite(seed.title);
  const t = seed.title.toLowerCase();

  let qualification = seed.qualification;
  if (!qualification) {
    if (t.includes('10th') || t.includes('matric') || t.includes('anganwadi') || t.includes('constable driver')) {
      qualification = 'Class 10th High School / Equivalent (Check official notice for trade/license)';
    } else if (t.includes('iti') || t.includes('apprentice') || t.includes('motor mechanic')) {
      qualification = 'Class 10th Passed with ITI Certificate in Relevant Trade';
    } else if (t.includes('10+2') || t.includes('inter') || t.includes('chsl') || t.includes('constable') || t.includes('deled') || t.includes('conductor')) {
      qualification = '10+2 Intermediate / Equivalent from Recognized Board';
    } else if (t.includes('b.tech') || t.includes('engineer') || t.includes('technical')) {
      qualification = 'B.E. / B.Tech / Diploma in Relevant Engineering Discipline';
    } else if (t.includes('tgt') || t.includes('pgt') || t.includes('tet') || t.includes('principal') || t.includes('educator')) {
      qualification = 'Graduation / Post Graduation with B.Ed / D.El.Ed / TET as per Post';
    } else if (seed.category === 'documents') {
      qualification = 'All Eligible Citizens / Students (As per Service Rules)';
    } else {
      qualification = 'Graduation / Equivalent Degree (Check Official Notification)';
    }
  }

  let feeSummary = 'Refer to the official department notification for category-wise fee details.';
  if (seed.category === 'latest-jobs' || seed.category === 'iti-jobs') {
    feeSummary = 'General / OBC / EWS: As notified (typically ₹100 – ₹750) · SC / ST / Female / PwBD: Exempted / Reduced';
  } else if (seed.category === 'results' || seed.category === 'admit-cards' || seed.category === 'answer-key' || seed.category === 'syllabus') {
    feeSummary = 'No fee required to view / download official updates on the department portal.';
  } else if (seed.category === 'documents') {
    feeSummary = 'Standard government portal service fee (as applicable at eDistrict / CSC / UIDAI / NSDL).';
  }

  const ageLimit =
    seed.category === 'documents' || seed.category === 'admission'
      ? 'Check official notification for minimum/maximum age eligibility.'
      : 'Minimum: 18 Years · Maximum: 25–40 Years (Post-wise; Age relaxation as per government rules)';

  const summary =
    seed.category === 'results'
      ? `${org} has published the latest update for ${seed.title}. Registered candidates can check their qualifying status, marks, or merit list on the official portal using their registration details.`
      : seed.category === 'admit-cards'
        ? `${org} has released the latest schedule/hall ticket notice for ${seed.title}. Candidates are advised to verify their exam city, shift timing, and photo ID guidelines early.`
        : seed.category === 'answer-key'
          ? `${org} has released the official answer key notice for ${seed.title}. Candidates can match their recorded responses and submit objections within the specified schedule.`
          : seed.category === 'documents'
            ? `Quick guide for ${seed.title} through ${org}. Use the verified official portal link to apply online, check verification status, or download digital documents safely.`
            : `${org} has released information regarding ${seed.title}. Review key dates, eligibility requirements, vacancy details, and official instructions before proceeding.`;

  const sourceUrl = buildSourceUrl(seed.id);

  return {
    id: seed.id,
    title: seed.title,
    category: seed.category,
    organization: org,
    postDate: seed.postDate,
    lastDate: seed.lastDate,
    examDate: seed.examDate,
    vacancies: seed.vacancies,
    qualification,
    statusTag: seed.statusTag,
    stateOrScope: scope,
    officialSite: site,
    sourceUrl,
    importantLinks: buildImportantLinks(seed.category, site, sourceUrl, seed.title),
    feeSummary,
    ageLimit,
    selectionProcess: buildSelection(seed.category, seed.title),
    summary,
    steps: buildSteps(seed.category, org),
  };
}

export interface LiveFeedPayload {
  id: string;
  title: string;
  category: CategoryKey;
  postDate: string;
  sourceUrl: string;
  summary?: string;
}

export function hydrateLiveUpdate(raw: LiveFeedPayload): PortalItem {
  const safeUrl = (() => {
    try {
      const u = new URL(raw.sourceUrl);
      return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : '';
    } catch {
      return '';
    }
  })();

  const base = hydrate({
    id: raw.id,
    title: raw.title,
    category: raw.category,
    postDate: raw.postDate,
    statusTag: 'New',
  });

  const finalSourceUrl = safeUrl || base.sourceUrl;

  return {
    ...base,
    sourceUrl: finalSourceUrl,
    importantLinks: buildImportantLinks(base.category, base.officialSite, finalSourceUrl, base.title),
    summary: raw.summary && raw.summary.length > 20 ? raw.summary : base.summary,
  };
}

const RAW_ITEMS: RawSeed[] = [
  // RESULTS (25)
  { id: 'upsssc-junior-assistant-2026', title: 'UPSSSC Junior Assistant Typing Test Result 2026', category: 'results', postDate: '29 Dec 2026', statusTag: 'Out' },
  { id: 'upsssc-junior-analyst-food-result-2025', title: 'UPSSSC Junior Analyst Food 2024 Final Result With Marks', category: 'results', postDate: '28 Dec 2026', statusTag: 'Final' },
  { id: 'upcisb-cooperative-bank-2026', title: 'UPCISB UP Cooperative Bank Various Post Final Result 2026', category: 'results', postDate: '28 Dec 2026', statusTag: 'Final' },
  { id: 'cisf-asi-paramedical-staff-2026-res', title: 'CISF ASI Paramedical Staff Answer Key 2026 – Out', category: 'results', postDate: '27 Dec 2026', statusTag: 'Out' },
  { id: 'bsf-hcm-asi-steno-2025', title: 'BSF CAPF HC (Ministerial) CBT Result 2026 – Out', category: 'results', postDate: '27 Dec 2026', statusTag: 'Out' },
  { id: 'rrb-technician-2026', title: 'Railway RRB Technician Gr-I Result / Score Card 2026', category: 'results', postDate: '26 Dec 2026', statusTag: 'Score Card' },
  { id: 'rrvunl-je-junior-assistant-2026', title: 'RRVUNL Junior Engineer JE Result 2026', category: 'results', postDate: '25 Dec 2026' },
  { id: 'nta-ugc-net-december-2026-res', title: 'NTA UGC NET JRF December Answer Key 2026', category: 'results', postDate: '24 Dec 2026' },
  { id: 'ongc-apprentice-2026', title: 'ONGC Apprentice Result 2026', category: 'results', postDate: '24 Dec 2026' },
  { id: 'mp-police-hc-and-asi-2026', title: 'MPESB MP Police HC Computer and ASI Computer Practical Final Result 2026', category: 'results', postDate: '23 Dec 2026' },
  { id: 'rrb-ntpc-graduate-level-2026', title: 'RRB NTPC Graduate Level Final Result 2026', category: 'results', postDate: '22 Dec 2026', statusTag: 'Final' },
  { id: 'uiicl-ao-2026', title: 'UIICL Administrative Officers AO Mains Result 2026', category: 'results', postDate: '21 Dec 2026' },
  { id: 'upessc-up-tgt-2026-res', title: 'UPESSC UP TGT Answer Key 2026', category: 'results', postDate: '20 Dec 2026' },
  { id: 'ssc-gd-constable-2026', title: 'SSC GD Constable PET / PST Result 2026', category: 'results', postDate: '20 Dec 2026', statusTag: 'Out' },
  { id: 'ncl-various-post-2026', title: 'NCL HEMM Result 2026', category: 'results', postDate: '19 Dec 2026' },
  { id: 'delhi-high-court-spa-pa-2026', title: 'Delhi High Court SPA Typing Test Result 2026', category: 'results', postDate: '18 Dec 2026' },
  { id: 'upsssc-regional-youth-welfare-officer-2026', title: 'UPSSSC Regional Youth Welfare Officer Eligibility Result 2026', category: 'results', postDate: '17 Dec 2026' },
  { id: 'upsssc-sports-directorate-2026', title: 'UPSSSC Sports Directorate Eligibility Result 2026', category: 'results', postDate: '16 Dec 2026' },
  { id: 'ssc-chte-2025', title: 'SSC JHT 2025 Paper-II Marks – Out', category: 'results', postDate: '16 Dec 2026', statusTag: 'Out' },
  { id: 'upsssc-vidhan-bhawan-guard-fire-guard-2026-res', title: 'UPSSSC Vidhan Bhawan Guard / Fire Guard Answer Key 2026', category: 'results', postDate: '15 Dec 2026' },
  { id: 'upsssc-auditor-assistant-accountant-2026-res', title: 'UPSSSC Auditor / Assistant Accountant Answer Key 2026', category: 'results', postDate: '14 Dec 2026' },
  { id: 'upsssc-veterinary-pharmacist-2026-res', title: 'UPSSSC Veterinary Pharmacist Answer Key 2026', category: 'results', postDate: '14 Dec 2026' },
  { id: 'upsssc-leo-2026-res', title: 'UPSSSC Livestock Extension Officer Answer Key 2026', category: 'results', postDate: '13 Dec 2026' },
  { id: 'upsssc-computer-operator-2026-res', title: 'UPSSSC Computer Operator Answer Key 2026', category: 'results', postDate: '12 Dec 2026' },
  { id: 'ssc-stenographer-2026', title: 'SSC Stenographer Result 2026 – Out', category: 'results', postDate: '11 Dec 2026', statusTag: 'Out' },

  // ADMIT CARDS (25)
  { id: 'ssc-jht-2026', title: 'SSC Combined Hindi Translators JHT Paper-II Exam Date 2027 – Out', category: 'admit-cards', postDate: '29 Dec 2026', examDate: 'Feb 2027', statusTag: 'Out' },
  { id: 'rrb-isolated-categories-2026', title: 'Railway RRB Isolated Categories Application Status 2026 – Out', category: 'admit-cards', postDate: '28 Dec 2026', statusTag: 'Out' },
  { id: 'rrb-ntpc-inter-level-07-2026', title: 'RRB NTPC 10+2 UG Exam City Details 2026', category: 'admit-cards', postDate: '28 Dec 2026', examDate: 'Jan 2027' },
  { id: 'upessc-up-principal-inter-level-2026', title: 'UPESSC UP Principal Inter Level Exam City Details 2026', category: 'admit-cards', postDate: '27 Dec 2026' },
  { id: 'upessc-up-headmaster-2026', title: 'UPESSC UP Headmaster Exam City Details 2026', category: 'admit-cards', postDate: '27 Dec 2026' },
  { id: 'ssc-chsl-sep-2026', title: 'SSC CHSL 10+2 Tier-I Admit Card 2026', category: 'admit-cards', postDate: '26 Dec 2026', examDate: 'Jan 2027', statusTag: 'Admit Card' },
  { id: 'isro-ursc-various-post-2026', title: 'ISRO URSC Various Post Admit Card 2026', category: 'admit-cards', postDate: '26 Dec 2026' },
  { id: 'upsc-principal-2026', title: 'UPSC Principal, Vice Principal Admit Card 2026', category: 'admit-cards', postDate: '25 Dec 2026' },
  { id: 'allahabad-hc-private-secretary-gr-i-2026', title: 'Allahabad HC Private Secretary Gr-I Stage-II Exam City Details 2026', category: 'admit-cards', postDate: '25 Dec 2026' },
  { id: 'upsssc-inter-12th-level-2026', title: 'UPSSSC Inter (12th) Level Exam Date 2026', category: 'admit-cards', postDate: '24 Dec 2026' },
  { id: 'ibps-clerk-16th-2026', title: 'IBPS Clerk (CSA) 16th Mains Admit Card 2026', category: 'admit-cards', postDate: '23 Dec 2026' },
  { id: 'rrb-section-controller-03-2026', title: 'RRB Section Controller CBAT Exam Date 2026 – Out', category: 'admit-cards', postDate: '23 Dec 2026', statusTag: 'Out' },
  { id: 'bpsc-72nd-pre-2026', title: 'Bihar BPSC 72 Pre New Exam Date 2026', category: 'admit-cards', postDate: '22 Dec 2026' },
  { id: 'haryana-police-constable-2026', title: 'HSSC Police Constable PMT Schedule 2026', category: 'admit-cards', postDate: '22 Dec 2026' },
  { id: 'isro-sdsc-shar-various-post-2026', title: 'ISRO SDSC SHAR Various Post Exam Date 2026', category: 'admit-cards', postDate: '21 Dec 2026' },
  { id: 'nta-niftee-2027', title: 'NTA NIFTEE 2027 Exam City Details', category: 'admit-cards', postDate: '20 Dec 2026' },
  { id: 'nbems-various-post-2026', title: 'NBEMS Group A, B & C Various Post Skill Test Date 2026', category: 'admit-cards', postDate: '20 Dec 2026' },
  { id: 'rrb-ntpc-graduate-level-06-2026', title: 'RRB NTPC Graduate Level Admit Card 2026', category: 'admit-cards', postDate: '19 Dec 2026' },
  { id: 'sidbi-bank-grade-a-b-2026', title: 'SIDBI Assistant Manager Admit Card 2026', category: 'admit-cards', postDate: '18 Dec 2026' },
  { id: 'bihar-board-class-10th-12th-2027', title: 'Bihar Board Class 10th / 12th Model Question Paper 2027', category: 'admit-cards', postDate: '18 Dec 2026' },
  { id: 'ukpsc-lower-pcs-2026', title: 'UKPSC Lower PCS Pre Admit Card 2026', category: 'admit-cards', postDate: '17 Dec 2026' },
  { id: 'bihar-bpsc-aes-2025', title: 'BPSC AES Interview Schedule 2026', category: 'admit-cards', postDate: '16 Dec 2026' },
  { id: 'railway-rrb-station-master-2026', title: 'Railway RRB Station Master Exam Date 2026', category: 'admit-cards', postDate: '15 Dec 2026' },
  { id: 'ctet-september-2026-adm', title: 'CTET Exam Admit Card 2026', category: 'admit-cards', postDate: '14 Dec 2026' },
  { id: 'rpsc-apo-2026', title: 'RPSC APO Mains Exam Date 2026', category: 'admit-cards', postDate: '14 Dec 2026' },

  // LATEST JOBS (25)
  { id: 'up-cm-kamal-yojana-2026', title: 'CM Kamal Yojana UP 2026', category: 'latest-jobs', postDate: '29 Dec 2026', lastDate: 'As Notified', statusTag: 'Trending' },
  { id: 'rrb-group-d-2027', title: 'Railway RRB Group D Online Form 2027 (35,600 Posts)', category: 'latest-jobs', postDate: '29 Dec 2026', lastDate: 'Feb 2027', vacancies: '35,600', statusTag: 'Hot' },
  { id: 'assam-rifles-technical-tradesman-2026', title: 'Assam Rifles Technical / Tradesman Online Form 2026 – Re-Open', category: 'latest-jobs', postDate: '28 Dec 2026', statusTag: 'Re-Open' },
  { id: 'upsrtc-bus-conductor-2027', title: 'UPSRTC Bus Conductor Online Form 2027 (4087 Posts)', category: 'latest-jobs', postDate: '28 Dec 2026', vacancies: '4,087', lastDate: 'Jan 2027' },
  { id: 'pspcl-lineman-apprentice-2026', title: 'PSPCL Lineman Apprentice Online Form 2026 – Last Date Today', category: 'latest-jobs', postDate: '27 Dec 2026', lastDate: '29 Dec 2026', statusTag: 'Last Date Today' },
  { id: 'up-police-constable-2027', title: 'UP Police Constable Online Form 2026 (2954 Posts)', category: 'latest-jobs', postDate: '27 Dec 2026', vacancies: '2,954', lastDate: 'Jan 2027' },
  { id: 'mppsc-pre-2027', title: 'MPPSC Pre 2027 Online Form', category: 'latest-jobs', postDate: '26 Dec 2026', lastDate: 'Jan 2027' },
  { id: 'bpsc-aedo-nov26', title: 'BPSC AEDO Online Form 2026', category: 'latest-jobs', postDate: '25 Dec 2026' },
  { id: 'uptet-2027-feb-exam', title: 'UPTET Exam 2027 Online Form', category: 'latest-jobs', postDate: '25 Dec 2026', examDate: 'Feb 2027' },
  { id: 'up-police-si-2027', title: 'UP Police SI Online Form 2026 (1668 Posts)', category: 'latest-jobs', postDate: '24 Dec 2026', vacancies: '1,668', lastDate: 'Jan 2027' },
  { id: 'oicl-administrative-officer-2027', title: 'OICL Administrative Officer Online Form 2027', category: 'latest-jobs', postDate: '24 Dec 2026' },
  { id: 'lic-hfl-junior-assistant-2027', title: 'LIC HFL Junior Assistant Online Form 2027', category: 'latest-jobs', postDate: '23 Dec 2026' },
  { id: 'bseb-deled-2027-job', title: 'Bihar BSEB DElEd 2027 Online Form', category: 'latest-jobs', postDate: '23 Dec 2026' },
  { id: 'uiic-assistant-2027', title: 'United Insurance UIIC Assistant Online Form 2026', category: 'latest-jobs', postDate: '22 Dec 2026' },
  { id: 'up-police-si-confidential-asi-clerk-asi-accounts-dec-2026', title: 'UP Police SI Confidential ASI Clerk, Accounts Online Form 2026', category: 'latest-jobs', postDate: '21 Dec 2026' },
  { id: 'crpf-paramedical-staff-2027', title: 'CRPF Paramedical Staff Online Form 2027', category: 'latest-jobs', postDate: '21 Dec 2026' },
  { id: 'rrc-wr-apprentice-2027', title: 'Railway RRC WR Apprentice Online Form 2027 (6473 Posts)', category: 'latest-jobs', postDate: '20 Dec 2026', vacancies: '6,473' },
  { id: 'allahabad-high-court-uphjs-2027', title: 'Allahabad High Court UPHJS Online Form 2027', category: 'latest-jobs', postDate: '19 Dec 2026' },
  { id: 'indian-navy-102-b-tech-july-2027', title: 'Indian Navy 10+2 B.Tech Cadet Entry July 2027 Online Form', category: 'latest-jobs', postDate: '18 Dec 2026' },
  { id: 'indian-army-ssc-technical-69th-women-oct2027', title: 'Indian Army SSC Technical 69th Women October 2027 Online Form', category: 'latest-jobs', postDate: '18 Dec 2026' },
  { id: 'indian-army-ssc-technical-69th-men-oct27', title: 'Indian Army SSC Technical 69th Men October 2027 Online Form', category: 'latest-jobs', postDate: '18 Dec 2026' },
  { id: 'indian-navy-ssc-officer-january-2028-batch', title: 'Indian Navy SSC Officer January 2028 Batch Online Form', category: 'latest-jobs', postDate: '17 Dec 2026' },
  { id: 'ippb-ja-am-2027', title: 'IPPB Junior Associate / Assistant Manager Online Form 2027', category: 'latest-jobs', postDate: '16 Dec 2026' },
  { id: 'rrc-er-apprentice-2026', title: 'RRC ER Apprentice Online Form 2026 (3304 Posts)', category: 'latest-jobs', postDate: '15 Dec 2026', vacancies: '3,304' },
  { id: 'bpsc-district-arts-culture-officer-2026', title: 'BPSC District Arts & Culture Officer Online Form 2026', category: 'latest-jobs', postDate: '14 Dec 2026' },

  // ANSWER KEY (15)
  { id: 'cisf-asi-paramedical-staff-2026', title: 'CISF ASI Paramedical Staff Answer Key 2026 – Out', category: 'answer-key', postDate: '29 Dec 2026', statusTag: 'Out' },
  { id: 'nta-ugc-net-december-2026-2', title: 'NTA UGC NET JRF December Answer Key 2026', category: 'answer-key', postDate: '28 Dec 2026' },
  { id: 'haryana-htet-online-form-2026', title: 'Haryana HTET Answer Key 2026 – Out', category: 'answer-key', postDate: '27 Dec 2026', statusTag: 'Out' },
  { id: 'supreme-court-junior-court-attendant-2026', title: 'Supreme Court Junior Court Attendant Answer Key 2026 – Out', category: 'answer-key', postDate: '26 Dec 2026', statusTag: 'Out' },
  { id: 'mpesb-primary-and-secondary-teachers-mspstet-2026', title: 'MPESB Primary and Secondary Teachers MSPSTET Answer Key 2026', category: 'answer-key', postDate: '25 Dec 2026' },
  { id: 'upessc-up-tgt-2026', title: 'UPESSC UP TGT Answer Key 2026', category: 'answer-key', postDate: '24 Dec 2026' },
  { id: 'jhtet-online-form-2026', title: 'Jharkhand Teacher Eligibility Test JHTET Answer Key 2026 – Out', category: 'answer-key', postDate: '23 Dec 2026', statusTag: 'Out' },
  { id: 'supreme-court-assistant-2026', title: 'Supreme Court SCI Court Assistant Answer Key 2026 – Out', category: 'answer-key', postDate: '22 Dec 2026', statusTag: 'Out' },
  { id: 'upsssc-vidhan-bhawan-guard-fire-guard-2026', title: 'UPSSSC Vidhan Bhawan Guard / Fire Guard Answer Key 2026', category: 'answer-key', postDate: '20 Dec 2026' },
  { id: 'upsssc-auditor-assistant-accountant-2026', title: 'UPSSSC Auditor / Assistant Accountant Answer Key 2026', category: 'answer-key', postDate: '19 Dec 2026' },
  { id: 'upsssc-veterinary-pharmacist-2026', title: 'UPSSSC Veterinary Pharmacist Answer Key 2026', category: 'answer-key', postDate: '18 Dec 2026' },
  { id: 'upsssc-leo-2026', title: 'UPSSSC Livestock Extension Officer Answer Key 2026', category: 'answer-key', postDate: '17 Dec 2026' },
  { id: 'upsssc-computer-operator-2026', title: 'UPSSSC Computer Operator Answer Key 2026', category: 'answer-key', postDate: '16 Dec 2026' },
  { id: 'up-pgt-teacher-2026', title: 'UP PGT Teacher Answer Key 2026 – Out', category: 'answer-key', postDate: '15 Dec 2026', statusTag: 'Out' },
  { id: 'rssb-cet-12th-level-2026', title: 'RSSB CET 12th Level Answer Key 2026', category: 'answer-key', postDate: '14 Dec 2026' },

  // DOCUMENTS (12)
  { id: 'nielit-ccc-exam-2026', title: 'NIELIT CCC Online Form, Admit Card, Result 2026', category: 'documents', postDate: '28 Dec 2026' },
  { id: 'up-scholarship-2026', title: 'UP Scholarship Online Form 2026-27', category: 'documents', postDate: '27 Dec 2026' },
  { id: 'rajasthan-uttar-matric-scholarship-2026', title: 'Rajasthan Uttar Matric Scholarship 2026', category: 'documents', postDate: '25 Dec 2026' },
  { id: 'aadhar-card-download-correction-status-2026', title: 'Aadhar Card Download, Correction, Status 2026', category: 'documents', postDate: '24 Dec 2026' },
  { id: 'pan-card-registration-correction-other-service-2026', title: 'PAN Card Registration, Correction & Other Service 2026', category: 'documents', postDate: '23 Dec 2026' },
  { id: 'up-income-cast-residential-certificate-online-verification-2026', title: 'UP Income, Caste, Residential Certificate Online Verification 2026', category: 'documents', postDate: '22 Dec 2026' },
  { id: 'bihar-income-cast-residential-certificate-online-apply-verification-2026', title: 'Bihar Income, Caste, Residential Certificate Online Apply & Verification 2026', category: 'documents', postDate: '21 Dec 2026' },
  { id: 'voter-id-registration-other-voter-service-2026', title: 'Voter ID Registration & Other Voter Service 2026', category: 'documents', postDate: '20 Dec 2026' },
  { id: 'bihar-dakhil-kharij-registration-online-2026', title: 'Bihar Dakhil Kharij, Registration Online 2026', category: 'documents', postDate: '19 Dec 2026' },
  { id: 'up-dakhil-kharij-registration-online-2026', title: 'UP Dakhil Kharij, Registration Online 2026', category: 'documents', postDate: '18 Dec 2026' },
  { id: 'delhi-laxmi-yojana-2026', title: 'Delhi Laxmi Yojana Form 2026', category: 'documents', postDate: '16 Dec 2026' },
  { id: 'up-police-upprpb-one-time-registration-otr-online-form-2025', title: 'UP Police OTR Registration 2025', category: 'documents', postDate: '15 Dec 2026' },

  // ADMISSION (15)
  { id: 'up-cm-kamal-yojana-2026-adm', title: 'CM Kamal Yojana UP 2026', category: 'admission', postDate: '29 Dec 2026' },
  { id: 'bseb-deled-2027', title: 'Bihar BSEB DElEd 2027 Online Form', category: 'admission', postDate: '28 Dec 2026' },
  { id: 'nta-cmat-2027', title: 'NTA CMAT 2027 Online Form', category: 'admission', postDate: '27 Dec 2026' },
  { id: 'kvs-class-1-2027', title: 'KVS Class 1 Online Form 2027', category: 'admission', postDate: '26 Dec 2026' },
  { id: 'nta-jee-mains-session-i-2027', title: 'NTA JEE Mains Session I Correction / Edit Form 2027 – Re-Open', category: 'admission', postDate: '25 Dec 2026', statusTag: 'Re-Open' },
  { id: 'cuet-pg-2027', title: 'NTA CUET PG Online Form 2027', category: 'admission', postDate: '24 Dec 2026' },
  { id: 'up-rte-2027', title: 'UP RTE Online Form 2027', category: 'admission', postDate: '23 Dec 2026' },
  { id: 'up-polytechnic-jeecup-2027', title: 'UP Polytechnic JEECUP 2027 Online Form', category: 'admission', postDate: '22 Dec 2026', statusTag: 'New' },
  { id: 'up-tablet-laptop-e-kyc-portal-2026', title: 'UP Free Tablet / Laptop E-KYC Portal 2026', category: 'admission', postDate: '20 Dec 2026' },
  { id: 'nta-aissee-2027', title: 'NTA AISSEE 2027 Online Form', category: 'admission', postDate: '19 Dec 2026' },
  { id: 'bihar-bseb-deled-spot-admission-2025-27', title: 'Bihar BSEB DElEd Spot Admission 2025-27', category: 'admission', postDate: '18 Dec 2026' },
  { id: 'bcece-online-mop-up-counselling-2025', title: 'BCECE Mop-Up Revised Counselling Schedule 2025', category: 'admission', postDate: '17 Dec 2026' },
  { id: 'bihar-iti-cat-2025-offline-mop-up-counselling-date-extended', title: 'Bihar ITI CAT Offline Mop-Up Counselling 2025', category: 'admission', postDate: '16 Dec 2026' },
  { id: 'up-polytechnic-jeecup-online-counseling-2025', title: 'UP Polytechnic JEECUP Online Counseling 2025', category: 'admission', postDate: '15 Dec 2026' },
  { id: 'muit-diploma-admissions-online-form-2025', title: 'MUIT Diploma Admissions Online Form 2025', category: 'admission', postDate: '14 Dec 2026' },

  // 10TH/ITI JOBS (11)
  { id: 'upsssc-junior-engineer-je-electrical-2026', title: 'UPSSSC Junior Engineer JE (Electrical) Online Form 2026', category: 'iti-jobs', postDate: '28 Dec 2026' },
  { id: 'mp-police-constable-driver-2026', title: 'MPESB MP Police Constable Driver Online Form 2026', category: 'iti-jobs', postDate: '27 Dec 2026' },
  { id: 'mpesb-group-3-sub-engineer-2026', title: 'MPESB Group 3 Sub Engineer & Other Post Online Form 2026', category: 'iti-jobs', postDate: '25 Dec 2026' },
  { id: 'itbp-hc-motor-mechanic-2026', title: 'ITBP HC (Motor Mechanic) Online Form 2026', category: 'iti-jobs', postDate: '24 Dec 2026' },
  { id: 'uksssc-group-c-2026', title: 'UKSSSC Group C Various Post Online Form 2026', category: 'iti-jobs', postDate: '23 Dec 2026' },
  { id: 'jssc-102-inter-level-jilcce-2026', title: 'JSSC 10+2 Inter Level JILCCE Online Form 2026', category: 'iti-jobs', postDate: '22 Dec 2026' },
  { id: 'rrc-sr-apprentice-2026', title: 'RRC SR Apprentice Online Form 2026 (4471 Posts)', category: 'iti-jobs', postDate: '21 Dec 2026', vacancies: '4,471' },
  { id: 'rrc-ecor-apprentice-2026', title: 'RRC ECOR Apprentice Online Form 2026', category: 'iti-jobs', postDate: '20 Dec 2026' },
  { id: 'pgcil-apprentice-2026', title: 'PGCIL Apprentice Online Form 2026', category: 'iti-jobs', postDate: '19 Dec 2026' },
  { id: 'rcf-kapurthala-apprentice-2026', title: 'RCF Kapurthala Apprentice Online Form 2026', category: 'iti-jobs', postDate: '18 Dec 2026' },
  { id: 'odisha-anganwadi-bharti-2026', title: 'Odisha Anganwadi Bharti Online Form 2026', category: 'iti-jobs', postDate: '17 Dec 2026' },

  // OUTSOURCING JOBS (15)
  { id: 'upsrtc-ghaziabad-bus-conductor-2027', title: 'UPSRTC Ghaziabad Bus Conductor Online Form 2027', category: 'outsourcing-jobs', postDate: '29 Dec 2026' },
  { id: 'upsrtc-meerut-bus-conductor-2027', title: 'UPSRTC Meerut Bus Conductor Online Form 2027', category: 'outsourcing-jobs', postDate: '28 Dec 2026' },
  { id: 'up-ballia-ecce-educator-2026', title: 'UP Ballia ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '27 Dec 2026' },
  { id: 'up-balrampur-ecce-educator-2026', title: 'UP Balrampur ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '26 Dec 2026' },
  { id: 'up-saharanpur-ecce-educator-2026', title: 'UP Saharanpur ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '25 Dec 2026' },
  { id: 'up-mahoba-ecce-educator-2026', title: 'UP Mahoba ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '24 Dec 2026' },
  { id: 'up-varanasi-ecce-educator-form-2026', title: 'UP Varanasi ECCE Educator Online Form 2026 (Phase II)', category: 'outsourcing-jobs', postDate: '23 Dec 2026' },
  { id: 'up-unnao-ecce-educator-2026', title: 'UP Unnao ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '22 Dec 2026' },
  { id: 'up-sant-ravidas-nagar-ecce-educator-2026', title: 'UP Sant Ravidas Nagar ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '21 Dec 2026' },
  { id: 'up-ayodhya-ecce-educator-form-2026', title: 'UP Ayodhya ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '20 Dec 2026' },
  { id: 'up-varanasi-ecce-educator-2026', title: 'UP Varanasi ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '19 Dec 2026' },
  { id: 'up-prayagraj-ecce-educator-2026', title: 'UP Prayagraj ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '18 Dec 2026' },
  { id: 'up-sant-kabir-nagar-ecce-educator-2026', title: 'UP Sant Kabir Nagar ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '17 Dec 2026' },
  { id: 'up-bulandshahar-ecce-educator-2026', title: 'UP Bulandshahar ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '16 Dec 2026' },
  { id: 'up-kanpur-ecce-educator-2026', title: 'UP Kanpur ECCE Educator Online Form 2026', category: 'outsourcing-jobs', postDate: '15 Dec 2026' },

  // SYLLABUS (7)
  { id: 'ctet-september-2026', title: 'CTET Exam Admit Card & Syllabus Pattern 2026', category: 'syllabus', postDate: '28 Dec 2026' },
  { id: 'asrb-icar-technical-assistant-2026', title: 'ASRB ICAR Technical Assistant Online Form & Syllabus 2026', category: 'syllabus', postDate: '26 Dec 2026' },
  { id: 'uppsc-various-posts-2026', title: 'UPPSC Various Posts Online Form & Exam Pattern 2026', category: 'syllabus', postDate: '24 Dec 2026' },
  { id: 'bpsc-school-teacher-tre-4-0-2026', title: 'BPSC School Teacher TRE 4.0 Syllabus (33,320 Posts) 2026', category: 'syllabus', postDate: '22 Dec 2026', vacancies: '33,320' },
  { id: 'aai-junior-executive-manager-2026', title: 'AAI Junior Executive & Manager Syllabus & Admit Card 2026', category: 'syllabus', postDate: '20 Dec 2026' },
  { id: 'nielit-ccc-exam-2026-syl', title: 'NIELIT CCC Complete Syllabus & Exam Guide 2026', category: 'syllabus', postDate: '18 Dec 2026' },
  { id: '2026-bank-of-baroda-lbo-aug26', title: 'Bank Of Baroda LBO Exam Pattern & Admit Card 2026 – Out', category: 'syllabus', postDate: '16 Dec 2026', statusTag: 'Out' },
];

export const PORTAL_ITEMS: PortalItem[] = RAW_ITEMS.map(hydrate);

export const HIGHLIGHT_CARDS: HighlightCard[] = [
  {
    id: 'hl-1',
    targetItemId: 'up-cm-kamal-yojana-2026',
    label: 'CM Kamal Yojana Online Form 2026',
    subLabel: 'UP Welfare Scheme',
    bgClass: 'bg-[#e30a0a]',
    hoverClass: 'hover:bg-[#bf0808]',
    category: 'latest-jobs',
  },
  {
    id: 'hl-2',
    targetItemId: 'rrb-group-d-2027',
    label: 'Railway RRB Group D Form',
    subLabel: '35,600 Posts',
    bgClass: 'bg-[#d95004]',
    hoverClass: 'hover:bg-[#b54203]',
    category: 'latest-jobs',
  },
  {
    id: 'hl-3',
    targetItemId: 'bpsc-school-teacher-tre-4-0-2026',
    label: 'BPSC TRE 4.0 Teacher Form',
    subLabel: '33,320 Posts',
    bgClass: 'bg-[#a30c9b]',
    hoverClass: 'hover:bg-[#82097c]',
    category: 'syllabus',
  },
  {
    id: 'hl-4',
    targetItemId: 'up-polytechnic-jeecup-2027',
    label: 'UP Polytechnic JEECUP Form 2027',
    subLabel: 'Admission Open',
    bgClass: 'bg-[#0d13b5]',
    hoverClass: 'hover:bg-[#090e8a]',
    category: 'admission',
  },
  {
    id: 'hl-5',
    targetItemId: 'up-police-constable-2027',
    label: 'UP Police Constable Form',
    subLabel: '2,954 Posts',
    bgClass: 'bg-[#6f7305]',
    hoverClass: 'hover:bg-[#575a04]',
    category: 'latest-jobs',
  },
  {
    id: 'hl-6',
    targetItemId: 'up-police-si-2027',
    label: 'UP Police SI Online Form',
    subLabel: '1,668 Posts',
    bgClass: 'bg-[#0066cc]',
    hoverClass: 'hover:bg-[#0052a3]',
    category: 'latest-jobs',
  },
  {
    id: 'hl-7',
    targetItemId: 'ssc-chsl-sep-2026',
    label: 'SSC CHSL 10+2 Tier-I Admit Card 2026',
    subLabel: 'Download Now',
    bgClass: 'bg-[#5f0000]',
    hoverClass: 'hover:bg-[#470000]',
    category: 'admit-cards',
  },
  {
    id: 'hl-8',
    targetItemId: 'uptet-2027-feb-exam',
    label: 'UPTET February Online Form 2027',
    subLabel: 'Apply Online',
    bgClass: 'bg-[#076b1e]',
    hoverClass: 'hover:bg-[#055217]',
    category: 'latest-jobs',
  },
];

export const POPULAR_LINKS: PopularLinkItem[] = [
  { label: 'All India Results', category: 'results' },
  { label: 'UP Police Bharti', query: 'UP Police' },
  { label: 'Bihar Exam & Jobs', query: 'Bihar' },
  { label: 'Railway RRB / RRC', query: 'RRB' },
  { label: 'SSC Exams 2026–27', query: 'SSC' },
  { label: 'UPSSSC Updates', query: 'UPSSSC' },
  { label: 'Teacher & TET Jobs', query: 'TET' },
  { label: '10th / ITI Apprentice', category: 'iti-jobs' },
  { label: '10+2 Inter Level', query: '10+2' },
  { label: 'Defence & Police', query: 'Indian' },
  { label: 'Admission 2027', category: 'admission' },
  { label: 'Answer Keys', category: 'answer-key' },
  { label: 'Scholarship & Docs', category: 'documents' },
  { label: 'Outsourcing Jobs', category: 'outsourcing-jobs' },
  { label: 'Exam Syllabus', category: 'syllabus' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is ALL IN ONE RESULT?',
    answer: 'ALL IN ONE RESULT is a centralized educational and career information portal where students and job seekers can find latest government job notifications, exam results, admit cards, answer keys, admission forms, syllabus outlines, document services, and free student utility tools in one place.',
  },
  {
    question: 'How can I check the latest government job vacancies?',
    answer: 'Open the "Latest Job" tab in the navigation bar or browse the Latest Jobs section on the homepage. You can also use the quick search bar (Ctrl+K or Search icon) to filter by exam name, state, board, or qualification such as 10th, 12th, ITI, or Graduation.',
  },
  {
    question: 'Can I save or bookmark exams to check later?',
    answer: 'Yes. Click the bookmark icon next to any job, admit card, result, or answer key—or click "Save" inside its detail page. All saved items are stored locally in your browser under the "Saved" section.',
  },
  {
    question: 'What free tools are available on ALL IN ONE RESULT?',
    answer: 'Under the Tools section, you can use an exact Age Eligibility Calculator, Percentage & CGPA Converter, Exam Photo & Signature KB Compressor, Negative Marking Score Calculator, Daily Mock Quiz, and a live English/Hindi Typing Speed Test (WPM & Accuracy).',
  },
  {
    question: 'Should I verify details on official government websites?',
    answer: 'Always. ALL IN ONE RESULT aggregates public exam information for quick student reference. Before paying fees, submitting applications, or relying on results, verify all dates, eligibility rules, and notices directly on the concerned official department website.',
  },
];
