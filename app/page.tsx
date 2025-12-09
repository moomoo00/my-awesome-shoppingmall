import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Users, Sparkles, Heart } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-serif font-bold tracking-tight">스타일</div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#" className="text-sm font-medium hover:text-accent transition-colors">
                소개
              </Link>
              <Link href="#" className="text-sm font-medium hover:text-accent transition-colors">
                컬렉션
              </Link>
              <Link href="#" className="text-sm font-medium hover:text-accent transition-colors">
                스토리
              </Link>
              <Link href="#" className="text-sm font-medium hover:text-accent transition-colors">
                문의
              </Link>
            </div>
            <Button className="hidden sm:inline-flex">쇼핑하기</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-900">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
            style={{ animation: "pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite" }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-balance leading-tight">
            현대적 라이프스타일을 위한 우아한 패션
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance">
            일상의 필수품부터 특별한 순간을 위한 아이템까지, 품질과 우아함이 담긴 엄선된 컬렉션을 만나보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              컬렉션 살펴보기 <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline">
              우리의 이야기
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">프리미엄 패브릭 컬렉션</h2>
              <p className="text-lg text-muted-foreground mb-4">
                전 세계의 지속 가능한 공급처에서 엄선한 최고급 소재를 사용합니다. 모든 제품은 정성스럽게 선별되고
                제작되어 오래 입을 수 있는 품질을 보장합니다.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                품질에 대한 저희의 약속은 시즌을 거쳐 변하지 않는 아름다움을 유지한다는 의미입니다.
              </p>
              <Button size="lg" variant="outline">
                프리미엄 컬렉션 보기
              </Button>
            </div>
            <div className="aspect-square bg-gradient-to-br from-neutral-200 via-neutral-300 to-neutral-400 dark:from-neutral-700 dark:via-neutral-800 dark:to-neutral-900 rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-accent" />
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">프리미엄 패브릭</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16 text-center">왜 스타일을 선택하나요?</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col items-start">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">지속 가능한 실천</h3>
              <p className="text-muted-foreground">
                윤리적인 생산과 친환경 패키징에 약속합니다. 바깥으로나 안으로나 모두 기분 좋은 패션입니다.
              </p>
            </div>
            <div className="flex flex-col items-start">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">전문적인 큐레이션</h3>
              <p className="text-muted-foreground">
                디자인 팀이 정성스럽게 최신 트렌드와 클래식 스타일을 담은 모든 컬렉션을 선별합니다.
              </p>
            </div>
            <div className="flex flex-col items-start">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">고객 최우선</h3>
              <p className="text-muted-foreground">
                당신의 만족이 저희의 우선입니다. 간편한 반품, 개인 스타일링 조언, 최고의 고객 서비스를 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16 text-center">우리의 컬렉션</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "베이직 에센셜",
                gradient: "from-neutral-100 via-neutral-200 to-neutral-300",
                darkGradient: "dark:from-neutral-800 dark:via-neutral-700 dark:to-neutral-600",
                icon: "👕",
                description: "모든 옷장에 필수적인 완벽한 기본 아이템",
              },
              {
                title: "이브닝 웨어",
                gradient: "from-neutral-800 via-neutral-900 to-black",
                darkGradient: "dark:from-neutral-900 dark:via-black dark:to-neutral-950",
                icon: "👗",
                description: "특별한 순간을 위한 세련된 스타일",
              },
              {
                title: "캐주얼 컴포트",
                gradient: "from-amber-100 via-orange-100 to-amber-200",
                darkGradient: "dark:from-amber-900 dark:via-orange-900 dark:to-amber-800",
                icon: "🧥",
                description: "편안하면서도 고급스러운 일상 의류",
              },
            ].map((collection, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className={`aspect-square bg-gradient-to-br ${collection.gradient} ${collection.darkGradient} rounded-lg overflow-hidden mb-4 relative group-hover:scale-105 transition-transform duration-300`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl md:text-7xl opacity-60 group-hover:opacity-80 transition-opacity">
                      {collection.icon}
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-serif font-bold mb-2">{collection.title}</h3>
                <p className="text-muted-foreground">{collection.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-900 text-neutral-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">당신의 스타일을 한 단계 업그레이드하세요</h2>
          <p className="text-lg text-neutral-300 mb-8">
            수천 명의 고객이 이미 저희와 함께 자신이 사랑하는 스타일을 발견했습니다.
          </p>
          <Button size="lg" variant="secondary" className="px-8">
            지금 쇼핑하기 <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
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
                  <Link href="#" className="hover:text-foreground transition-colors">
                    컬렉션
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    신상품
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    세일
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">회사</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    회사 소개
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    지속 가능성
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-foreground transition-colors">
                    채용정보
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    문의
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">지원</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    반품 안내
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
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
