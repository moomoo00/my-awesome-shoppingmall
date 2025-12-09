import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Briefcase, CheckCircle2, Users, TrendingUp, Heart } from "lucide-react"

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
              스타일
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-sm font-medium hover:text-accent transition-colors">
                홈
              </Link>
              <Link href="/careers" className="text-sm font-medium text-accent">
                채용정보
              </Link>
            </div>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/">쇼핑하기</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            채용정보
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            스타일과 함께 성장할 인재를 찾고 있습니다
          </p>
          <Button asChild variant="outline" size="lg">
            <Link href="/">
              <ArrowLeft className="mr-2 w-4 h-4" />
              홈으로 돌아가기
            </Link>
          </Button>
        </div>
      </section>

      {/* Job Posting Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 md:p-12 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">
                  MD (머천다이징 디자이너) 채용
                </h2>
                <p className="text-muted-foreground">
                  패션 브랜드의 상품 기획 및 머천다이징을 담당할 인재를 모집합니다
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-8 mt-8">
              <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                <Users className="w-6 h-6" />
                채용 상세 정보
              </h3>

              <div className="space-y-8">
                {/* 직무 소개 */}
                <div>
                  <h4 className="text-xl font-bold mb-4">직무 소개</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    스타일 브랜드의 상품 기획 및 머천다이징을 담당하여, 트렌드 분석과 고객 니즈를 반영한 
                    상품 기획 및 디자인을 수행합니다. 시장 조사, 경쟁사 분석, 상품 라인업 구성 등 
                    브랜드의 핵심 상품 전략을 수립하고 실행합니다.
                  </p>
                </div>

                {/* 주요 업무 */}
                <div>
                  <h4 className="text-xl font-bold mb-4">주요 업무</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span>시장 트렌드 및 경쟁사 분석을 통한 상품 기획</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span>계절별 컬렉션 기획 및 상품 라인업 구성</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span>상품 디자인 컨셉 개발 및 디자인 가이드라인 수립</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span>원단 및 소재 선정 및 샘플 검토</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span>제작사와의 협업 및 상품 품질 관리</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span>상품 가격 책정 및 수량 계획 수립</span>
                    </li>
                  </ul>
                </div>

                {/* 자격 요건 */}
                <div>
                  <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    자격 요건
                  </h4>
                  <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                    <div>
                      <h5 className="font-semibold mb-2 text-foreground">필수 요건</h5>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>패션/의류 관련 학과 졸업 또는 동일 업무 경력 3년 이상</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>패션 트렌드에 대한 높은 관심과 이해도</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>상품 기획 및 머천다이징 업무 경험</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>Adobe Photoshop, Illustrator 등 디자인 툴 활용 능력</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>Excel, PowerPoint 등 오피스 프로그램 활용 능력</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>원활한 커뮤니케이션 능력 및 팀워크</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2 text-foreground">우대 사항</h5>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>온라인 패션 브랜드 또는 유통업계 경력</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>해외 브랜드 또는 글로벌 트렌드 분석 경험</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>데이터 분석 및 시장 조사 경험</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>영어 회화 가능자</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 근무 조건 */}
                <div>
                  <h4 className="text-xl font-bold mb-4">근무 조건</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">근무 형태</p>
                        <p className="text-sm text-muted-foreground">정규직 (수습기간 3개월)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">근무 시간</p>
                        <p className="text-sm text-muted-foreground">주 5일 근무 (09:00 - 18:00)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">근무지</p>
                        <p className="text-sm text-muted-foreground">서울시 강남구</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">급여</p>
                        <p className="text-sm text-muted-foreground">면접 후 협의</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 지원 방법 */}
                <div className="border-t border-border pt-8">
                  <h4 className="text-xl font-bold mb-4">지원 방법</h4>
                  <div className="bg-accent/10 rounded-lg p-6">
                    <p className="text-muted-foreground mb-4">
                      이메일로 지원서를 보내주세요. 서류 전형 후 개별 연락 드립니다.
                    </p>
                    <div className="space-y-2">
                      <p className="font-semibold">이메일: <span className="text-accent">careers@style.co.kr</span></p>
                      <p className="text-sm text-muted-foreground">
                        제목: [MD 채용] 이름_지원
                      </p>
                      <p className="text-sm text-muted-foreground">
                        첨부: 이력서, 자기소개서, 포트폴리오 (선택)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-serif font-bold text-lg mb-4">스타일</h4>
              <p className="text-sm text-muted-foreground">현대적인 개인을 위한 프리미엄 패션. 오래가는 품질.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">쇼핑</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    컬렉션
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    신상품
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    세일
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">회사</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    회사 소개
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    지속 가능성
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-foreground transition-colors">
                    채용정보
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    문의
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">지원</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    반품 안내
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    개인정보 보호
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; 2025 스타일. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-foreground transition-colors">
                Instagram
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                Facebook
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                Twitter
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

