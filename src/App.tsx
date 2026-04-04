import { useEffect, useState } from 'react';
import { 
  MessageCircle, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  BarChart3, 
  Zap,
  FileSpreadsheet,
  RefreshCw,
  AlertTriangle,
  Eye,
  Unplug,
  Cog,
  Link2,
  Code2,
  PieChart,
  Database,
  Users,
  MapPin,
  Building2,
  FileText,
  CheckCircle2,
  ArrowRight,
  Star,
  Phone,
  Search,
  Paintbrush,
  Rocket,
  Settings,
  ChevronDown
} from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/59172698986?text=Hola%20quiero%20automatizar%20mi%20negocio";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-['Inter',sans-serif] text-gray-800 bg-white overflow-x-hidden">
      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse-slow group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          ¡Escríbenos ahora!
        </span>
      </a>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className={`font-bold text-xl ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                Lucho Servicios
              </span>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full font-medium transition-all hover:shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Contactar ahora
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-3xl"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwYTEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-40"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-blue-200 px-4 py-2 rounded-full text-sm mb-6">
                <MapPin className="w-4 h-4" />
                Santa Cruz de la Sierra, Bolivia
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Deja de perder tiempo con{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  procesos manuales
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
                Automatiza tu negocio y reduce costos operativos{' '}
                <span className="font-semibold text-white">desde el primer mes</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-2xl hover:shadow-green-500/30 hover:-translate-y-1"
                >
                  <MessageCircle className="w-6 h-6" />
                  Hablar por WhatsApp ahora
                </a>
                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg transition-all border border-white/20"
                >
                  Ver servicios
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-12 flex flex-wrap gap-8 justify-center lg:justify-start text-blue-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span>+50 proyectos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span>100% a medida</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span>Soporte continuo</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="hidden lg:block relative">
              <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-white font-medium">Dashboard de Productividad</span>
                      <span className="text-green-400 text-sm">+47% ↑</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-blue-500/30 rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-white">89%</div>
                        <div className="text-xs text-blue-200">Eficiencia</div>
                      </div>
                      <div className="bg-cyan-500/30 rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-white">-50%</div>
                        <div className="text-xs text-blue-200">Errores</div>
                      </div>
                      <div className="bg-green-500/30 rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-white">3x</div>
                        <div className="text-xs text-blue-200">Velocidad</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1 bg-white/10 rounded-lg p-3">
                      <BarChart3 className="w-8 h-8 text-cyan-400 mb-2" />
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex-1 bg-white/10 rounded-lg p-3">
                      <TrendingUp className="w-8 h-8 text-green-400 mb-2" />
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full w-4/5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Proceso automatizado</div>
                    <div className="text-sm text-gray-500">Ahorro: 4 hrs/día</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl animate-float-delayed">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Zap className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Sistema integrado</div>
                    <div className="text-sm text-gray-500">ERP + CRM + BI</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <span className="inline-block bg-red-100 text-red-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              El problema
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              ¿Tu empresa está atrapada en esto?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Muchos negocios pierden tiempo, dinero y oportunidades por culpa de procesos obsoletos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FileSpreadsheet,
                title: "Uso excesivo de Excel",
                description: "Hojas de cálculo infinitas que nadie entiende y datos desactualizados",
                color: "red"
              },
              {
                icon: RefreshCw,
                title: "Procesos manuales repetitivos",
                description: "Tu equipo pierde horas haciendo lo mismo todos los días",
                color: "orange"
              },
              {
                icon: AlertTriangle,
                title: "Errores humanos frecuentes",
                description: "Datos incorrectos que generan pérdidas y retrabajos",
                color: "yellow"
              },
              {
                icon: Eye,
                title: "Falta de control en tiempo real",
                description: "No sabes lo que pasa en tu negocio hasta que es tarde",
                color: "red"
              },
              {
                icon: Unplug,
                title: "Sistemas que no se comunican",
                description: "Información dispersa en diferentes plataformas sin conexión",
                color: "orange"
              },
              {
                icon: Clock,
                title: "Pérdida de tiempo valioso",
                description: "Tu equipo trabaja más horas de las necesarias",
                color: "yellow"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 bg-white rounded-2xl p-6 border border-gray-200 hover:border-red-200 hover:shadow-xl transition-all group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-${item.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-7 h-7 text-${item.color}-500`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <p className="text-lg text-gray-700 mb-6">
              <span className="font-semibold">¿Te identificas?</span> No estás solo. La buena noticia es que tiene solución.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-all hover:shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Quiero resolver esto
            </a>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
              <span className="inline-block bg-green-100 text-green-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                La solución
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Automatización inteligente para tu negocio
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Transformo tus procesos manuales en sistemas automáticos que trabajan 24/7, 
                sin errores y con información en tiempo real.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Cog, text: "Automatización de procesos empresariales" },
                  { icon: Link2, text: "Integración de sistemas (ERP, apps, bases de datos)" },
                  { icon: Code2, text: "Desarrollo de software 100% a medida" },
                  { icon: PieChart, text: "Dashboards con información en tiempo real" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-lg font-medium text-gray-800">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
              <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-10">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-center">
                    <div className="text-4xl font-bold text-white mb-1">50%</div>
                    <div className="text-blue-200 text-sm">menos tiempo</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-center">
                    <div className="text-4xl font-bold text-white mb-1">0</div>
                    <div className="text-blue-200 text-sm">errores humanos</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-center">
                    <div className="text-4xl font-bold text-white mb-1">24/7</div>
                    <div className="text-blue-200 text-sm">funcionando</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-center">
                    <div className="text-4xl font-bold text-white mb-1">100%</div>
                    <div className="text-blue-200 text-sm">personalizado</div>
                  </div>
                </div>
                
                <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-white font-medium">Sistema en vivo</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-200">Procesos automatizados</span>
                      <span className="text-white font-medium">127 hoy</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-200">Tiempo ahorrado</span>
                      <span className="text-white font-medium">8.5 hrs</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-200">Errores prevenidos</span>
                      <span className="text-white font-medium">23</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-200 rounded-3xl blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Beneficios
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Resultados que transforman tu negocio
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No se trata de tecnología, se trata de resultados medibles para tu empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Ahorro de tiempo operativo",
                color: "blue",
                // color: "from-blue-500 to-blue-600",
                description: "Reduce hasta un 50% el tiempo que tu equipo dedica a tareas repetitivas",
                highlight: "Hasta 50%"
              },
              {
                icon: ShieldCheck,
                title: "Reducción de errores",
                color: "green",
                // color: "from-green-500 to-green-600",
                description: "Elimina los errores humanos en procesos críticos de tu negocio",
                highlight: "Cero errores"
              },
              {
                icon: TrendingUp,
                title: "Mayor productividad",
                color: "purple",
                description: "Tu equipo se enfoca en lo que realmente genera valor",
                highlight: "3x más"
                // color: "from-purple-500 to-purple-600"
              },
              {
                icon: BarChart3,
                color: "cyan",
                //color: "from-cyan-500 to-cyan-600",
                title: "Información en tiempo real",
                description: "Toma decisiones basadas en datos actualizados al momento",
                highlight: "24/7"
              },
              {
                icon: Rocket,
                title: "Escalabilidad del negocio",
                description: "Crece sin necesidad de contratar más personal administrativo",
                highlight: "Sin límites",
                // color: "orange"
                color: "from-orange-500 to-orange-600"
              },
              {
                icon: Database,
                title: "Control total",
                description: "Toda la información de tu negocio centralizada y accesible",
                highlight: "Un solo lugar",
                //color: "indigo"
                color: "from-indigo-500 to-indigo-600"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-bold text-blue-600 mb-2">{item.highlight}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 md:py-28 bg-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <span className="inline-block bg-white/10 text-blue-200 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Servicios
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Soluciones a tu medida
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Cada negocio es único. Por eso, desarrollo soluciones personalizadas que se adaptan a tus necesidades específicas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Cog,
                title: "Automatización de procesos empresariales",
                description: "Automatizo tareas repetitivas para que tu equipo se enfoque en lo estratégico"
              },
              {
                icon: Code2,
                title: "Desarrollo de sistemas web",
                description: "Aplicaciones web modernas, rápidas y seguras para tu operación"
              },
              {
                icon: Link2,
                title: "Integración con ERP",
                description: "Conecto tu ERP con otras herramientas para un flujo de datos sin interrupciones"
              },
              {
                icon: PieChart,
                title: "BI y reportes inteligentes",
                description: "Dashboards ejecutivos con la información que necesitas para decidir"
              },
              {
                icon: Database,
                title: "Optimización de bases de datos",
                description: "Mejoro el rendimiento y la estructura de tus datos empresariales"
              },
              {
                icon: Settings,
                title: "Mantenimiento y soporte",
                description: "Acompañamiento continuo para asegurar que todo funcione perfecto"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/20 transition-all group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-blue-200">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-2xl hover:shadow-green-500/30"
            >
              <MessageCircle className="w-6 h-6" />
              Solicitar cotización gratis
            </a>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <span className="inline-block bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Casos de uso
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Proyectos que generan resultados
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ejemplos reales de cómo la automatización transforma negocios como el tuyo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Users,
                title: "Sistema de asistencia automatizado",
                description: "Control de entrada y salida de personal con registro automático, reportes en tiempo real y alertas de ausencias.",
                results: ["Reducción de 80% en tiempo de control", "Eliminación de fraude de asistencia", "Reportes automáticos diarios"],
                sector: "Recursos Humanos"
              },
              {
                icon: MapPin,
                title: "Control de entregas con geolocalización",
                description: "Sistema TMS con tracking en tiempo real, optimización de rutas y confirmación de entregas con foto.",
                results: ["30% más entregas por día", "Reducción de reclamos en 60%", "Visibilidad total de la operación"],
                sector: "Logística"
              },
              {
                icon: Building2,
                title: "Gestión inmobiliaria digital",
                description: "Plataforma completa para gestión de propiedades, contratos, cobros automáticos y reportes de ocupación.",
                results: ["Cobranza 40% más efectiva", "Cero papeles físicos", "Control de 500+ propiedades"],
                sector: "Inmobiliaria"
              },
              {
                icon: FileText,
                title: "Automatización de reportes",
                description: "Generación automática de reportes gerenciales desde múltiples fuentes de datos con envío programado.",
                results: ["De 4 horas a 5 minutos", "Información siempre actualizada", "Dashboards ejecutivos"],
                sector: "Dirección General"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 group"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-blue-600 mb-1 block">{item.sector}</span>
                      <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">{item.description}</p>
                  <div className="space-y-2">
                    {item.results.map((result, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <span className="inline-block bg-cyan-100 text-cyan-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Proceso
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Así trabajamos juntos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un proceso simple y transparente para transformar tu negocio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Search,
                title: "Diagnóstico",
                description: "Analizamos tus procesos actuales y detectamos oportunidades de mejora"
              },
              {
                step: "02",
                icon: Paintbrush,
                title: "Diseño de solución",
                description: "Creamos una propuesta personalizada con tiempos y costos claros"
              },
              {
                step: "03",
                icon: Rocket,
                title: "Implementación",
                description: "Desarrollamos e implementamos la solución paso a paso"
              },
              {
                step: "04",
                icon: RefreshCw,
                title: "Automatización continua",
                description: "Optimizamos y agregamos mejoras según crece tu negocio"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 relative"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all h-full text-center relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm font-bold px-4 py-1 rounded-full">
                    Paso {item.step}
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mx-auto mb-6 mt-4">
                    <item.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-blue-200"></div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <p className="text-lg text-gray-700 mb-6">
              <span className="font-semibold">El primer paso es una conversación.</span> Sin compromisos, sin costo.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-xl"
            >
              <MessageCircle className="w-6 h-6" />
              Agendar diagnóstico gratis
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <span className="inline-block bg-yellow-100 text-yellow-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Testimonios
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Mendoza",
                role: "Gerente General",
                company: "Transportes del Oriente",
                text: "Antes pasábamos 4 horas armando reportes de entregas. Ahora se generan solos y puedo ver todo en tiempo real desde mi celular.",
                image: "CM"
              },
              {
                name: "Patricia Vargas",
                role: "Directora Administrativa",
                company: "Inmobiliaria Santa Cruz",
                text: "La gestión de 300 propiedades era un caos. Ahora todo está automatizado: contratos, cobros, renovaciones. ¡Increíble la diferencia!",
                image: "PV"
              },
              {
                name: "Roberto Gutiérrez",
                role: "CEO",
                company: "Distribuidora Central",
                text: "La integración con nuestro ERP fue perfecta. Ahorramos al menos 20 horas semanales en procesos administrativos. 100% recomendado.",
                image: "RG"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{item.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold">
                      {item.image}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.role}</div>
                      <div className="text-sm text-blue-600">{item.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Empieza hoy a automatizar tu negocio
            </h2>
            <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
              Cada día que pasa sin automatización es tiempo y dinero perdido. 
              Da el primer paso ahora con una consulta gratuita.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white px-10 py-5 rounded-full font-bold text-xl transition-all hover:shadow-2xl hover:shadow-green-500/30 hover:-translate-y-1"
              >
                <MessageCircle className="w-7 h-7" />
                Hablar por WhatsApp ahora
              </a>
            </div>

            <div className="flex flex-wrap gap-8 justify-center text-blue-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span>Respuesta en menos de 1 hora</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span>Diagnóstico sin costo</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span>Sin compromisos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl text-white">Lucho Servicios</span>
              </div>
              <p className="text-gray-400">
                Automatización de procesos y desarrollo de software a medida para empresas que quieren crecer.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-gray-400 mb-2">
                <MapPin className="w-5 h-5" />
                <span>Santa Cruz de la Sierra, Bolivia</span>
              </div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+591 72698986</span>
              </a>
            </div>
            
            <div className="text-center md:text-right">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Contactar ahora
              </a>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Lucho Servicios. Todos los derechos reservados.</p>
            <p className="mt-2">Tu socio en automatización y transformación digital</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
