import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Dumbbell,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Zap,
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Results-Driven',
      description:
        'Every workout, meal plan, and coaching session is designed with one goal: delivering measurable results that transform your body and mindset.',
    },
    {
      icon: Zap,
      title: 'High-Energy Approach',
      description:
        'We bring explosive energy to every training session, pushing you beyond your limits to achieve peak performance you never thought possible.',
    },
    {
      icon: Heart,
      title: 'Holistic Wellness',
      description:
        'True fitness goes beyond the gym. We focus on nutrition, mental health, recovery, and lifestyle changes for complete transformation.',
    },
    {
      icon: Dumbbell,
      title: 'Elite Training Methods',
      description:
        'Combining cutting-edge fitness science with proven techniques used by professional athletes to maximize your strength and endurance.',
    },
  ];

  const stats = [
    { value: '2018', label: 'Founded', icon: Award },
    { value: '2,500+', label: 'Transformations', icon: Users },
    { value: '95%', label: 'Goal Achievement', icon: TrendingUp },
    { value: '12+', label: 'Specializations', icon: Dumbbell },
  ];

  const team = [
    {
      name: 'Marcus Rodriguez',
      role: 'Head Coach & Founder',
      image: 'MR',
      bio: 'Former Olympic trainer with 12+ years transforming elite athletes and everyday champions.',
    },
    {
      name: 'Sarah Thompson',
      role: 'Nutrition Specialist',
      image: 'ST',
      bio: 'Certified sports nutritionist helping clients fuel their bodies for maximum performance.',
    },
    {
      name: 'Jake Mitchell',
      role: 'Strength & Conditioning',
      image: 'JM',
      bio: 'Ex-NFL strength coach specializing in explosive power development and injury prevention.',
    },
    {
      name: 'Lisa Chen',
      role: 'Wellness Coach',
      image: 'LC',
      bio: 'Mind-body specialist integrating mental resilience training with physical transformation.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Peak Performance
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Unleashing Your
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Ultimate Potential
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're elite fitness professionals dedicated to transforming bodies, minds, and lives
            through scientifically-backed training methods and unwavering commitment to your
            success.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Journey</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2018 by former Olympic trainer Marcus Rodriguez, Peak Performance
                Coaching was born from a simple belief: everyone deserves access to world-class
                fitness expertise.
              </p>
              <p>
                After witnessing countless people struggle with generic workout plans and
                cookie-cutter diets, Marcus assembled a team of elite specialists to deliver truly
                personalized coaching that adapts to your unique body, goals, and lifestyle.
              </p>
              <p>
                Today, we've helped over 2,500 clients achieve dramatic transformations, from busy
                executives losing 50+ pounds to weekend warriors completing their first marathons
                and bodybuilding competitions.
              </p>
            </div>
            <Button className="group">
              View Client Success Stories
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Your body is capable of incredible things. Our job is to unlock that
                      potential."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      - Marcus Rodriguez, Head Coach
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Core Principles</h3>
            <p className="text-muted-foreground">
              The fundamental beliefs that drive every training session, nutrition plan, and
              coaching conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Your Coaches</h3>
            <p className="text-muted-foreground">
              Elite fitness professionals with decades of combined experience in transforming lives
              through movement, nutrition, and mindset.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              View Full Coach Profiles
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "In 6 months, I went from struggling to climb stairs to deadlifting 300 pounds. Peak
                Performance didn't just change my body—they changed my entire life."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  AM
                </div>
                <div className="text-left">
                  <div className="font-semibold">Amanda Martinez</div>
                  <div className="text-sm text-muted-foreground">
                    Lost 45 lbs, Gained Confidence
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
