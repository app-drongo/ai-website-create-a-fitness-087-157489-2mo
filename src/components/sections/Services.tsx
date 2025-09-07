import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Dumbbell,
  Heart,
  Target,
  Users,
  Trophy,
  Clock,
  Zap,
  Activity,
} from 'lucide-react';

export default function ServicesListDescriptions() {
  const services = [
    {
      id: 'body-transformation',
      title: 'Complete Body Transformation',
      description: 'Comprehensive 12-week program for total body makeover',
      longDescription:
        "Our signature transformation program combines personalized training, nutrition coaching, and mindset work to deliver life-changing results. You'll receive daily support, custom meal plans, and progressive workouts designed for your body type and goals.",
      icon: Trophy,
      benefits: [
        'Custom training program with progressive overload',
        'Personalized macro-based nutrition plan',
        'Weekly body composition analysis',
        '24/7 coach support via app messaging',
      ],
      pricing: 'Starting at $497/month',
      timeline: '12-week intensive program',
      featured: true,
      badge: 'Most Results',
    },
    {
      id: 'strength-building',
      title: 'Elite Strength Building',
      description: 'Advanced powerlifting and strength training protocols',
      longDescription:
        'Designed for serious athletes and fitness enthusiasts who want to maximize their strength potential. This program focuses on compound movements, periodization, and advanced training techniques to break through plateaus.',
      icon: Dumbbell,
      benefits: [
        'Periodized strength programming',
        'Form analysis with video feedback',
        'Competition preparation coaching',
        'Supplement and recovery protocols',
      ],
      pricing: 'Starting at $297/month',
      timeline: '16-week strength cycles',
    },
    {
      id: 'metabolic-conditioning',
      title: 'Metabolic Conditioning & Fat Loss',
      description: 'High-intensity training for rapid fat loss and conditioning',
      longDescription:
        'Torch calories and build lean muscle with our scientifically-designed metabolic conditioning programs. Combining HIIT, circuit training, and metabolic finishers for maximum fat burning potential.',
      icon: Zap,
      benefits: [
        'HIIT and circuit training protocols',
        'Metabolic rate optimization strategies',
        'Cardio periodization planning',
        'Body fat tracking and analysis',
      ],
      pricing: 'Starting at $197/month',
      timeline: '8-week fat loss phases',
    },
    {
      id: 'nutrition-coaching',
      title: 'Precision Nutrition Coaching',
      description: 'Evidence-based nutrition strategies for optimal performance',
      longDescription:
        'Master your nutrition with our comprehensive coaching approach. Learn sustainable eating habits, meal timing strategies, and how to fuel your body for peak performance while enjoying the foods you love.',
      icon: Heart,
      benefits: [
        'Flexible dieting and macro coaching',
        'Meal prep strategies and recipes',
        'Supplement optimization protocols',
        'Metabolic health assessments',
      ],
      pricing: 'Starting at $247/month',
      timeline: '12-week nutrition mastery',
      badge: 'Life-Changing',
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary text-primary">
            Peak Performance Programs
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transform Your Body,
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Elevate Your Life
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Proven coaching programs that deliver real results. Choose your path to peak
            performance.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div key={service.id}>
                <div
                  className={`
                  group relative overflow-hidden rounded-2xl
                  ${
                    service.featured
                      ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5 p-8'
                      : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}
                >
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div
                        className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${
                          service.featured
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-primary/10 text-primary'
                        }
                      `}
                      >
                        <Icon className="size-7" />
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">{service.title}</h3>
                        {service.badge && (
                          <Badge variant={service.featured ? 'default' : 'secondary'}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-primary text-primary" />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">{service.description}</p>

                      {service.longDescription && (
                        <p className="text-muted-foreground">{service.longDescription}</p>
                      )}

                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Investment:</span>
                            <span className="text-sm font-semibold text-primary">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <Clock className="size-4 text-muted-foreground" />
                            <span className="text-sm font-semibold">{service.timeline}</span>
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button
                          variant={service.featured ? 'default' : 'outline'}
                          className="group/btn"
                          size="lg"
                        >
                          Start Free Trial
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separator between items */}
                {index < services.length - 1 && <Separator className="my-8" />}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 text-center border border-primary/20">
          <div className="flex justify-center mb-4">
            <Activity className="size-12 text-primary" />
          </div>
          <h3 className="text-2xl font-semibold mb-3">Ready to Reach Peak Performance?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Not sure which program is right for you? Book a free strategy session and we'll create a
            custom roadmap for your fitness goals.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Book Strategy Session
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
