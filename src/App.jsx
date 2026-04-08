import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  FileText,
  Phone,
  Mail,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Clock3,
  Users,
  Monitor,
  ChevronDown,
  Home,
  BriefcaseBusiness,
  Globe,
  MessageCircle,
} from 'lucide-react'

const links = {
  teacherProof: 'https://drive.google.com/file/d/1MvlW_0s-TeuQgTzOzVmJv71KKCmMKTws/view?usp=drive_link',
  teacherFeedback: 'https://drive.google.com/drive/folders/1QN7KNDrU3jZjKkefp59BT2u_lJZDNYYV?usp=sharing',
  level1Record: 'https://drive.google.com/drive/folders/1Kz18uO_Lh8mhdGBURhxEe_9iZ9jwDoUN?usp=drive_link',
  level1LessonSamples: 'https://drive.google.com/drive/folders/1Klcs9Vcdu-OlIOB2ReH348SGCMuWE_8E?usp=drive_link',
  level1WritingSamples: 'https://drive.google.com/drive/folders/1FnfuwtX_I9lErUuMv4CL0rY5Kip4J_Sq?usp=drive_link',
  level2Record: 'https://drive.google.com/drive/folders/1nNazAVS97w_QomzMs8eoaxrjzRMgt2VP?usp=drive_link',
  level2LessonSamples: 'https://drive.google.com/drive/folders/1Rh0obLAGkTYTAR8ddnUKsuRtHjazHD54?usp=drive_link',
  level2WritingSamples: 'https://drive.google.com/drive/folders/16SsDHj5R55ROJcG8M0X_YT8ogJzoQ7BH?usp=sharing',
  efset: 'https://www.efset.org/quick-check/',
  facebook: 'https://facebook.com/gianguyendayy',
  fanpage: 'https://facebook.com/thelanguage.town',
  instagram: 'https://instagram.com/thelanguagetown',
  threads: 'https://threads.net/@gnsdeeead',
}

const teacher = {
  name: 'Trần Gia Nguyễn (Gin)',
  headline: '8.0 IELTS Overall x5 • R9 | L8.5 | S8.5 | W8.5',
  shortBio:
    'Giáo viên tự do toàn thời gian, người quản lí nội dung ở The Language Town, vận hành các lớp học tiếng Anh với mô hình nhỏ gọn để hỗ trợ học viên sát sao hơn.',
  achievements: [
    '8.0 IELTS x4 - Điểm thành phần cao nhất qua 6 lần thi (8.5L | 9R | 8.5S | 8.5W).',
    'Tốt nghiệp loại giỏi ngành Ngôn ngữ Anh - chuyên ngành sư phạm.',
    '5 năm kinh nghiệm giảng dạy tiếng Anh cho người đi làm, giảng dạy tiếng Anh giao tiếp, và luyện thi IELTS.',
    'Giải ba học sinh giỏi tiếng Anh cấp tỉnh 2017.',
  ],
  contact: {
    phone: '0946316141',
    email: 'gianguyen130201@gmail.com',
  },
}

const level1 = {
  title: 'IELTS Level 01',
  subtitle: 'Đầu vào 4.0 • Đầu ra 5.5+',
  intro:
    'Lớp học level 01 phù hợp với những bạn đã có nền tảng từ vựng và ngữ pháp cơ bản. Lớp học chuyên sâu, tập trung, không lan man, phù hợp với những bạn có mong muốn luyện thi IELTS.',
  basicInfo: [
    'Đầu ra 5.5+; đầu vào bắt buộc 4.0 hoặc hơn',
    'Hình thức: online qua Zoom',
    'Sĩ số: tối đa 10 người học',
    'Mỗi tuần 2 buổi, mỗi buổi 2+ giờ học',
    'Thời lượng: 30 buổi học - 60+ giờ học tổng cộng',
    'Vận dụng một phần mô hình blended learning với flipped classroom: ở nhà xem bài; lên lớp nghe giảng củng cố + luyện tập và được chỉnh sửa; sau lớp làm bài tập về nhà → phù hợp với bạn nào có thể dành tối thiểu 4 giờ tự học ở nhà',
  ],
  notes: ['Lớp học không nhận học thử', 'Học phí hoàn thành trước ngày học'],
  pricing: {
    schedule: 'Lớp 01 tiếp theo dự kiến khai giảng vào tháng 5/2026.',
    duration:
      '30 buổi học chính thức (10 Nghe-Đọc, 10 Nói, 10 Viết) + 1 mock test Speaking & Writing miễn phí • Mỗi tuần 2 buổi • Mỗi buổi 2 giờ • Tổng cộng 60 giờ học • Lịch học theo giáo viên',
    tuition: '8.800.000 total 30 buổi (Không phát sinh)',
  },
  benefits: [
    'Mình trực tiếp đứng lớp, soạn tài liệu giảng dạy, chấm chữa bài và support các bạn.',
    'Feedback chi tiết cá nhân cho từng bài nói/viết.',
    '15 bài Viết và 8 homework Nói được feedback chi tiết.',
    'Tài liệu biên soạn riêng, bám sát format đề thi thật.',
    'Hệ thống bài tập đầy đủ trước - trong - sau buổi học.',
    'Thư viện tài liệu bổ trợ Reading/Listening + bài mẫu, từ vựng, templates.',
    'Hỗ trợ 1:1 ngoài giờ học.',
    'Record bài giảng lưu trữ đầy đủ.',
    'Lớp nhỏ, không đại trà, tối đa 10 học viên.',
  ],
  curriculum: {
    listeningReading: [
      ['READING 1', 'tổng quan bài đọc + completion'],
      ['READING 2', 'multiple choice (trắc nghiệm)'],
      ['READING 3', 'true false not given / yes no not given'],
      ['READING 4', 'matching headings & matching features'],
      ['READING 5', 'matching information & matching sentence endings'],
      ['LISTENING 1', 'tổng quan bài nghe + completion (part 1 & 4)'],
      ['LISTENING 2', 'matching'],
      ['LISTENING 3', 'multiple choice'],
      ['LISTENING 4', 'map'],
      ['LISTENING 5', 'short answer question + q&a: listening & reading'],
    ],
    writing: [
      ['WRITING 1', 'tổng quan writing + cách viết một đoạn văn có cấu trúc + opinion essay'],
      ['WRITING 2', 'task 2: opinion essay cont. — nâng cấp đoạn văn'],
      ['WRITING 3', 'task 1: process (quy trình)'],
      ['WRITING 4', 'task 2: dạng bài discussion essay — discuss both views'],
      ['WRITING 5', 'task 2: dạng bài lợi và hại (pros and cons)'],
      ['WRITING 6', 'task 1: map (bản đồ)'],
      ['WRITING 7', 'task 2: dạng bài C.E.S (cause effect solution)'],
      ['WRITING 8', 'task 1: dynamic chart (biểu đồ động)'],
      ['WRITING 9', 'task 2: dạng bài 2 câu hỏi (two-part questions)'],
      ['WRITING 10', 'task 1: static chart (biểu đồ tĩnh)'],
    ],
    speaking: [
      ['SPEAKING 1', 'describing people — part 1&2'],
      ['SPEAKING 2', 'describing places — part 1&2'],
      ['SPEAKING 3', 'describing work and study — part 1&2'],
      ['SPEAKING 4', 'describing activites — part 1&2'],
      ['SPEAKING 5', 'describing objects — part 1&2'],
      ['SPEAKING 6', 'describing past events — part 1&2'],
      ['SPEAKING 7', 'mock test 01 — lessons 123'],
      ['SPEAKING 8', 'mock test 02 — lessons 456'],
      ['SPEAKING 9', 'part 3: mở rộng ý tưởng tuyến tính — chủ đề urban life'],
      ['SPEAKING 10', 'part 3: nguyên nhân, kết quả, giải pháp — chủ đề environment'],
    ],
  },
  faqs: [
    {
      q: 'Lớp này mất gốc/ thấp hơn 4.0 có học được không?',
      a: [
        'Sorry nhưng mình e là sẽ khó và nặng cho bạn.',
        'Lớp học được thiết kế cho học viên có năng lực từ 4.0-4.5 IELTS (≈B1 CEFR) trở lên.',
      ],
    },
    {
      q: 'Lớp học 10 học viên thì làm sao take care kĩ lưỡng được?',
      a: [
        'Vẫn làm được nhờ lớp nhỏ, thời lượng đủ dài và phần support sau giờ học cá nhân hoá.',
        'Speaking và Writing đều có chữa chi tiết trên lớp và ngoài lớp.',
      ],
    },
  ],
  placement: [
    'Nếu đã từng thi 4.0+ chỉ cần báo điểm gần nhất.',
    'Nếu chưa từng thi: làm test Ngữ pháp/ từ vựng, Nghe và Nói — yêu cầu đạt B1.',
    'Nghe & Đọc: làm qua EF SET Quick Check.',
    'Nói: mình trực tiếp test và định hướng.',
    'Viết: gửi 1 bài task 2 qua file .docx.',
  ],
}

const level2 = {
  title: 'IELTS Level 02',
  subtitle: 'Đầu vào 5.5–6.5 • Đầu ra +1 band',
  intro:
    'Lớp dành cho học viên đã có nền tảng B2, muốn học chuyên sâu hơn để nâng band điểm, đặc biệt ở Speaking và Writing, đồng thời vẫn có hệ thống ôn Listening & Reading rõ ràng.',
  basicInfo: [
    'Đầu vào: tối thiểu B2 cho cả 4 kỹ năng (5.5–6.5) → đầu ra: +1 band (6.5-7.5)',
    'Hình thức: online (qua Zoom)',
    'Sĩ số: tối đa 10 học viên',
    'Lịch học: 2 buổi/tuần — mỗi buổi 2-2.5 giờ',
    'Thời lượng: 34 buổi (~70+ giờ học)',
    'Mô hình flipped classroom với học trước - học trên lớp - homework sau buổi.',
  ],
  notes: ['Lớp học không nhận học thử', 'Học phí hoàn tất trước ngày bắt đầu'],
  pricing: {
    schedule: 'Lớp 02 tiếp theo dự kiến khai giảng vào 15/04/2026 • Lịch: tối 2-4 20:00-22:00',
    duration: '34 buổi (~70+ giờ học)',
    tuition: 'Tổng cộng 10.000.000 (Không phát sinh)',
    sw: 'Combo Speaking + Writing 9.000.000',
    one: '600.000/buổi 2 giờ',
  },
  benefits: [
    'Giáo viên trực tiếp đứng lớp, soạn tài liệu, chấm chữa và support.',
    'Feedback cá nhân hoá cho Speaking & Writing.',
    '11 homework Viết + không giới hạn bài gửi thêm sau khoá.',
    '3 buổi speaking practice live + 3 giờ mock test 1-1 trong khoá.',
    'Tài liệu riêng, bám sát đề thi thật.',
    'Thư viện tự học Reading/Listening + samples + vocab.',
    'Record + tài liệu lưu trữ đầy đủ.',
    'Lớp không đại trà, quy mô nhỏ.',
  ],
  curriculum: {
    writing: [
      ['WRITING 1', 'Tổng quan task 2 • opinion essay • transportation & urbanization'],
      ['WRITING 2', 'Task Response • opinion essay cont. • crimes and punishments'],
      ['WRITING 3', 'Complex and compound sentence • Education'],
      ['WRITING 4', 'Tổng quan writing task 1 • Dynamic charts'],
      ['WRITING 5', 'Discussion essay • Referencing & Substitution • Art and Culture'],
      ['WRITING 6', 'Task 1 - Static charts'],
      ['WRITING 7', 'Nominalization, Collocations, Fixed phrases • Pros and cons'],
      ['WRITING 8', 'Task 1: Maps'],
      ['WRITING 9', 'Hedging language • C.E.S • Environment'],
      ['WRITING 10', 'Task 1: Process'],
      ['WRITING 11', 'Two-part questions • Example-led paragraph'],
      ['WRITING 12', 'Solving difficult questions • Mixed'],
    ],
    speaking: [
      ['SPEAKING 1', 'Tổng quan speaking • mô tả người'],
      ['SPEAKING 2', 'mô tả nơi chốn • Chunking & rhythm'],
      ['SPEAKING 3', 'Part 3 • Linear expansion + Concession'],
      ['REVISION 01', 'Revision 01 — Lessons 123'],
      ['SPEAKING 4', 'mô tả công việc • work, study and daily routines'],
      ['SPEAKING 5', 'mô tả hoạt động • hobbies • relative clause'],
      ['SPEAKING 6', 'Part 3 • Stress, Time and Hobbies'],
      ['REVISION 02', 'Revision 02 — Lessons 456'],
      ['SPEAKING 9', 'mô tả đồ vật • linking'],
      ['SPEAKING 10', 'mô tả sự kiện • storytelling • past tenses'],
      ['SPEAKING 11', 'Environment, History • Cause-Effect-Solution'],
      ['SPEAKING 12', 'Revision 03 — Lessons 9-11'],
    ],
    listeningReading: [
      ['READING 1', 'Overview + Matching headings'],
      ['READING 2', 'Multiple choice'],
      ['READING 3', 'True false not given / yes no not given'],
      ['READING 4', 'features - information - sentence endings'],
      ['READING 5', 'Note/ table/ diagram/ summary completion + Q&A'],
      ['LISTENING 1', 'Overview + Form completion (part 1)'],
      ['LISTENING 2', 'Multiple choice + Map (part 2)'],
      ['LISTENING 3', 'Matching (part 3)'],
      ['LISTENING 4', 'Multiple choice (part 3)'],
      ['LISTENING 5', 'Completion + short answer question (part 4)'],
    ],
  },
}

const writingService = {
  title: 'Dịch vụ chấm chữa IELTS Writing',
  intro:
    'Các bài viết được chấm chữa chi tiết theo 4 tiêu chí, kèm chỉnh logic, idea progression và nâng cấp diễn đạt theo target band.',
  packages: [
    ['LẺ 1 BÀI', 'Đề: bạn chọn • Trả bài sau 5 ngày • HSD: 1 năm', '150.000/bài'],
    ['GÓI 5 BÀI', 'Đề: bạn chọn • Gửi Google Drive • Trả bài sau 5 ngày • HSD: 1 năm', '625.000/5 bài'],
    ['GÓI 10 BÀI', 'Tương tự gói 5 bài', '1.000.000/10 bài'],
    ['GÓI INPUT TASK 2 + CHẤM CHỮA 10 BÀI', 'Có input, sample, sửa tóm tắt + bài viết', '1.500.000/10 bài task 2'],
  ],
}

function openNewTab(url) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

function Badge({ children }) {
  return <span className="badge">{children}</span>
}

function Button({ children, onClick, variant = 'primary', className = '' }) {
  return (
    <button onClick={onClick} className={`btn btn-${variant} ${className}`.trim()}>
      {children}
    </button>
  )
}

function Card({ children, className = '' }) {
  return <div className={`card ${className}`.trim()}>{children}</div>
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="section-title">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  )
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button className="faq-head" onClick={() => setOpen((v) => !v)}>
        <span>{q}</span>
        <ChevronDown className={`icon ${open ? 'rotate' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div className="faq-body">
              {a.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function CurriculumTable({ title, items }) {
  return (
    <Card>
      <h3 className="card-title">{title}</h3>
      <div className="curriculum-list">
        {items.map(([name, detail]) => (
          <div className="curriculum-row" key={name}>
            <div className="curriculum-name">{name}</div>
            <div className="curriculum-detail">{detail}</div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function HomePage({ go }) {
  return (
    <div className="page-wrap">
      <section className="hero card hero-card">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Badge>The Language Town • Course Booklet</Badge>
          <h1>Lớp học của Nguyễn</h1>
          <p className="hero-text">
            Khám phá các lớp học IELTS và dịch vụ học thuật với lộ trình rõ ràng, mô hình lớp nhỏ, và hỗ trợ cá nhân hoá.
          </p>
          <div className="hero-actions">
            <Button onClick={() => go('ielts-01')}>
              Xem lớp IELTS 01 <ArrowRight className="icon-inline" />
            </Button>
            <Button variant="secondary" onClick={() => go('ielts-02')}>
              Xem lớp IELTS 02
            </Button>
          </div>
          <div className="pill-row">
            {['Minimal', 'Clean', 'Interactive', 'Smooth animation'].map((item) => (
              <span className="pill" key={item}>{item}</span>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="content-section">
        <SectionTitle
          eyebrow="Menu lớp học"
          title="Chọn đúng lộ trình phù hợp với bạn"
          desc="Bấm vào từng mục để mở trang chi tiết gồm thông tin cơ bản, lộ trình, quyền lợi, FAQ và links tài liệu mẫu."
        />
        <div className="grid cards-grid four">
          {[
            ['IELTS Level 01', 'Đầu vào 4.0 • Đầu ra 5.5+', BookOpen, 'ielts-01'],
            ['IELTS Level 02', 'Đầu vào 5.5–6.5 • Đầu ra +1 band', GraduationCap, 'ielts-02'],
            ['Chấm chữa IELTS Writing', 'Các gói sửa bài chi tiết', FileText, 'writing'],
            ['English for Work (Biz)', 'Hiện đóng tuyển sinh', BriefcaseBusiness, 'biz'],
          ].map(([title, sub, Icon, key]) => (
            <Card key={title} className="menu-card">
              <div className="menu-icon"><Icon className="icon" /></div>
              <h3>{title}</h3>
              <p>{sub}</p>
              <Button variant="ghost" onClick={() => go(key)}>Xem chi tiết</Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="content-section">
        <Card className="teacher-card">
          <div>
            <Badge>Teacher profile</Badge>
            <h2>{teacher.name}</h2>
            <p>{teacher.shortBio}</p>
            <div className="stack-list">
              {teacher.achievements.map((item) => (
                <div className="list-item" key={item}><CheckCircle2 className="icon ok" /> <span>{item}</span></div>
              ))}
            </div>
          </div>
          <div className="teacher-side">
            <div className="teacher-highlight">
              <div className="muted">Headline</div>
              <div className="headline-text">{teacher.headline}</div>
            </div>
            <div className="teacher-contact">
              <div className="list-item"><Phone className="icon" /> <span>{teacher.contact.phone}</span></div>
              <div className="list-item"><Mail className="icon" /> <span>{teacher.contact.email}</span></div>
              <div className="button-row wrap">
                <Button variant="secondary" onClick={() => openNewTab(links.teacherProof)}>Bằng cấp <ExternalLink className="icon-inline" /></Button>
                <Button variant="secondary" onClick={() => openNewTab(links.teacherFeedback)}>Feedback <ExternalLink className="icon-inline" /></Button>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}

function CoursePage({ course, onBack, linksList }) {
  return (
    <div className="page-wrap">
      <section className="card hero-card inner-hero">
        <Button variant="ghost" onClick={onBack}><Home className="icon-inline" /> Về trang chính</Button>
        <Badge>Chi tiết lớp học</Badge>
        <h1>{course.title}</h1>
        <div className="subhead">{course.subtitle}</div>
        <p className="hero-text">{course.intro}</p>
      </section>

      <div className="grid two">
        <Card>
          <h3 className="card-title">Thông tin cơ bản</h3>
          <div className="stack-list">
            {course.basicInfo.map((item) => (
              <div className="list-item" key={item}><Sparkles className="icon" /> <span>{item}</span></div>
            ))}
          </div>
          <div className="badge-row">
            {course.notes.map((note) => <Badge key={note}>{note}</Badge>)}
          </div>
        </Card>
        <Card className="dark-card">
          <h3 className="card-title">Thời lượng & học phí</h3>
          <div className="pricing-grid">
            <div className="pricing-box"><div className="muted">Lịch học</div><p>{course.pricing.schedule}</p></div>
            <div className="pricing-box"><div className="muted">Thời lượng</div><p>{course.pricing.duration}</p></div>
            <div className="pricing-box full"><div className="muted">Học phí</div><p className="price-text">{course.pricing.tuition}</p>{course.pricing.sw && <p>{course.pricing.sw}</p>}{course.pricing.one && <p>{course.pricing.one}</p>}</div>
          </div>
        </Card>
      </div>

      <section className="content-section">
        <Card>
          <h3 className="card-title">Quyền lợi</h3>
          <div className="grid two benefit-grid">
            {course.benefits.map((item) => (
              <div key={item} className="benefit-item"><CheckCircle2 className="icon ok" /><span>{item}</span></div>
            ))}
          </div>
        </Card>
      </section>

      <div className="grid three">
        {course.curriculum.listeningReading && <CurriculumTable title="Listening & Reading" items={course.curriculum.listeningReading} />}
        <CurriculumTable title="Writing" items={course.curriculum.writing} />
        <CurriculumTable title="Speaking" items={course.curriculum.speaking} />
      </div>

      <div className="grid two">
        <Card>
          <h3 className="card-title">Kiểm tra đầu vào</h3>
          <div className="stack-list">
            {course.placement.map((item) => (
              <div key={item} className="list-item"><ArrowRight className="icon" /><span>{item}</span></div>
            ))}
          </div>
          <div className="button-row wrap top-gap">
            <Button variant="secondary" onClick={() => openNewTab(links.efset)}>EF SET Quick Check <ExternalLink className="icon-inline" /></Button>
          </div>
        </Card>
        <Card>
          <h3 className="card-title">FAQs</h3>
          <div className="faq-list">
            {course.faqs.map((item) => <FAQItem key={item.q} q={item.q} a={item.a} />)}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="card-title">Tài liệu mẫu & links mở tab mới</h3>
        <div className="button-row wrap">
          {linksList.map((item) => (
            <Button key={item.label} variant="secondary" onClick={() => openNewTab(item.href)}>
              {item.label} <ExternalLink className="icon-inline" />
            </Button>
          ))}
        </div>
      </Card>
    </div>
  )
}

function WritingPage({ onBack }) {
  return (
    <div className="page-wrap">
      <section className="card hero-card inner-hero">
        <Button variant="ghost" onClick={onBack}><Home className="icon-inline" /> Về trang chính</Button>
        <Badge>Writing service</Badge>
        <h1>{writingService.title}</h1>
        <p className="hero-text">{writingService.intro}</p>
      </section>
      <div className="grid two">
        {writingService.packages.map(([name, detail, price]) => (
          <Card key={name} className={name.includes('INPUT') ? 'dark-card' : ''}>
            <h3 className="card-title">{name}</h3>
            <p>{detail}</p>
            <p className="price-text top-gap">{price}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

function BizPage({ onBack }) {
  return (
    <div className="page-wrap">
      <section className="card hero-card inner-hero">
        <Button variant="ghost" onClick={onBack}><Home className="icon-inline" /> Về trang chính</Button>
        <Badge>Hiện đóng tuyển sinh</Badge>
        <h1>Tiếng Anh giao tiếp công sở (biz)</h1>
        <p className="hero-text">Lớp hiện đóng tuyển sinh. Sẽ thông báo khi có lịch tuyển sinh mới.</p>
      </section>
      <Card>
        <h3 className="card-title">Tổng quan</h3>
        <div className="stack-list">
          {[
            'Mục tiêu: vận dụng những gì đã học để giao tiếp ở nơi làm việc.',
            'Hình thức: Offline.',
            'Sĩ số: tối đa 8 người học.',
            'Mỗi tuần 2 buổi, mỗi buổi 1.5+ giờ học.',
            'Thời lượng: 18 buổi học (level 1) và 30 buổi học (level 2 đến 5).',
          ].map((item) => (
            <div className="list-item" key={item}><CheckCircle2 className="icon ok" /><span>{item}</span></div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setPage('home')}>The Language Town</button>
        <nav className="nav-links">
          {[
            ['home', 'Trang chính'],
            ['ielts-01', 'IELTS 01'],
            ['ielts-02', 'IELTS 02'],
            ['writing', 'Writing'],
          ].map(([key, label]) => (
            <button key={key} className={`nav-pill ${page === key ? 'active' : ''}`} onClick={() => setPage(key)}>{label}</button>
          ))}
        </nav>
        <Button className="hide-mobile" onClick={() => openNewTab(links.fanpage)}>Fanpage <ExternalLink className="icon-inline" /></Button>
      </header>

      <AnimatePresence mode="wait">
        <motion.main key={page} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
          {page === 'home' && <HomePage go={setPage} />}
          {page === 'ielts-01' && <CoursePage course={level1} onBack={() => setPage('home')} linksList={[
            { label: 'Record lớp Level 1', href: links.level1Record },
            { label: 'Mẫu bài học', href: links.level1LessonSamples },
            { label: 'Mẫu chấm chữa Writing', href: links.level1WritingSamples },
            { label: 'Bằng cấp', href: links.teacherProof },
            { label: 'Feedback học viên', href: links.teacherFeedback },
          ]} />}
          {page === 'ielts-02' && <CoursePage course={level2} onBack={() => setPage('home')} linksList={[
            { label: 'Record lớp Level 2', href: links.level2Record },
            { label: 'Mẫu tài liệu', href: links.level2LessonSamples },
            { label: 'Mẫu chấm chữa Writing', href: links.level2WritingSamples },
            { label: 'Bằng cấp', href: links.teacherProof },
            { label: 'Feedback học viên', href: links.teacherFeedback },
          ]} />}
          {page === 'writing' && <WritingPage onBack={() => setPage('home')} />}
          {page === 'biz' && <BizPage onBack={() => setPage('home')} />}
        </motion.main>
      </AnimatePresence>

      <footer className="footer">
        <div>
          <div className="footer-title">Lớp học của Nguyễn</div>
          <div className="muted">Deploy-ready Vite website</div>
        </div>
        <div className="button-row wrap">
          <Button variant="secondary" onClick={() => openNewTab(links.facebook)}><Globe className="icon-inline" /> Facebook</Button>
          <Button variant="secondary" onClick={() => openNewTab(links.threads)}><MessageCircle className="icon-inline" /> Threads</Button>
          <Button variant="secondary" onClick={() => openNewTab(links.instagram)}><Globe className="icon-inline" /> Instagram</Button>
        </div>
      </footer>
    </div>
  )
}
