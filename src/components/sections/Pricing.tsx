import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Pricing() {
  const plans = [
    {
      name: 'Foundation',
      description: 'Perfect for fitness beginners ready to start their transformation',
      price: '$97',
      period: '/month',
      badge: null,
      features: [
        'Custom workout plans',
        'Basic nutrition guidance',
        'Weekly check-ins',
        'Exercise video library',
        'Progress tracking app',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Peak Performance',
      description: 'Complete transformation system for serious fitness goals',
      price: '$197',
      period: '/month',
      badge: 'Most Popular',
      features: [
        'Personalized training programs',
        'Custom meal plans & recipes',
        'Bi-weekly 1-on-1 coaching calls',
        '24/7 coach messaging support',
        'Body composition analysis',
        'Supplement recommendations',
        'Workout form video reviews',
        'Monthly goal reassessment',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Elite Athlete',
      description: 'Premium coaching for advanced athletes and competitors',
      price: '$397',
      period: '/month',
      badge: 'Premium',
      features: [
        'Everything in Peak Performance',
        'Weekly 1-on-1 video sessions',
        'Competition prep protocols',
        'Advanced periodization',
        'Recovery optimization plans',
        'Performance testing analysis',
        'Direct coach phone access',
        'Custom supplement stacks',
      ],
      cta: 'Class Schedule',
      popular: false,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary text-primary">
            Coaching Programs
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transform Your Body,
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Unleash Your Potential
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Choose your path to peak performance. Every program includes personalized coaching,
            proven strategies, and unwavering support to achieve your fitness goals.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm">
              Monthly
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              3-Month Program
              <Badge variant="secondary" className="ml-2 text-xs bg-primary/10 text-primary">
                Save 25%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                'relative overflow-hidden transition-all duration-300 hover:shadow-lg',
                plan.popular
                  ? 'border-primary/50 shadow-lg shadow-primary/10 scale-105'
                  : 'border-border/50 hover:border-primary/20'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit border-accent text-accent">
                    {plan.badge}
                  </Badge>
                )}

                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">{plan.description}</CardDescription>

                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground mb-1">{plan.period}</span>}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={cn(
                    'w-full text-base py-6 font-bold',
                    plan.popular
                      ? 'bg-primary hover:bg-primary/90'
                      : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                  )}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === 'Peak Performance' && (
                  <p className="text-center text-sm text-muted-foreground">
                    7-day free trial • Cancel anytime • Results guaranteed
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">Ready to Dominate Your Fitness Goals?</h3>
          <p className="text-muted-foreground mb-6">
            Join hundreds of clients who've transformed their bodies and lives with Peak Performance
            Coaching. Your strongest, fittest self is waiting – let's unlock it together.
          </p>
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Book Strategy Session
          </Button>
        </div>
      </div>
    </section>
  );
}
