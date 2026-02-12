import { AirLayout } from "@/components/air/AirLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Crown, Star, Gift, Zap, Users, ShoppingBag, Trophy, Sparkles, Heart, ArrowRight } from "lucide-react";

const tiers = [
  { name: "Chai Buddy", icon: "🍵", min: 0, max: 499, color: "from-amber-400 to-orange-500", perks: ["1 point per ₹10 spent", "Birthday bonus 50 points", "Early access to new flavors"] },
  { name: "Masala Star", icon: "⭐", min: 500, max: 1499, color: "from-purple-400 to-pink-500", perks: ["1.5x points multiplier", "Free delivery on ₹500+", "Monthly surprise snack", "Exclusive member events"] },
  { name: "Golden Kettle", icon: "🏆", min: 1500, max: 3999, color: "from-yellow-400 to-amber-500", perks: ["2x points multiplier", "Free delivery always", "Quarterly merch gift", "Priority customer support", "Festival box early access"] },
  { name: "Diamond Sip", icon: "💎", min: 4000, max: 99999, color: "from-blue-400 to-indigo-600", perks: ["3x points multiplier", "Free delivery + priority", "Monthly premium gift box", "Personal LYKITT concierge", "Exclusive product launches", "VIP event invitations"] },
];

const rewards = [
  { name: "Free Masala Chai (5 pack)", points: 200, icon: "🍵" },
  { name: "LYKITT Sticker Pack", points: 300, icon: "🎨" },
  { name: "Telangana Snack Combo", points: 500, icon: "🍘" },
  { name: "LYKITT Tote Bag", points: 800, icon: "👜" },
  { name: "Premium Gift Hamper", points: 1500, icon: "🎁" },
  { name: "LYKITT AIR Hoodie", points: 2500, icon: "👕" },
  { name: "Ice Cream Party Pack", points: 3000, icon: "🍦" },
  { name: "Custom Gift Box (₹2000)", points: 5000, icon: "📦" },
];

const earnMethods = [
  { icon: ShoppingBag, title: "Shop & Earn", desc: "Earn 1 point for every ₹10 spent on LYKITT AIR", multiplier: "1x" },
  { icon: Users, title: "Refer Friends", desc: "Get 200 bonus points for every friend who signs up", multiplier: "+200" },
  { icon: Star, title: "Leave Reviews", desc: "Earn 25 points for every product review", multiplier: "+25" },
  { icon: Heart, title: "Social Share", desc: "Share on social media for 10 points per post", multiplier: "+10" },
  { icon: Gift, title: "Birthday Bonus", desc: "Earn 2x points during your birthday month", multiplier: "2x" },
  { icon: Zap, title: "Flash Challenges", desc: "Limited-time challenges with bonus point rewards", multiplier: "Varies" },
];

// Demo user data
const userPoints = 720;
const currentTier = tiers.find((t) => userPoints >= t.min && userPoints <= t.max)!;
const nextTier = tiers[tiers.indexOf(currentTier) + 1];

const AirLoyalty = () => {
  return (
    <AirLayout>
      {/* Hero */}
      <section className="gradient-bg py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <Badge className="mb-3 bg-white/20 text-white border-none"><Crown className="h-3 w-3 mr-1" /> Loyalty Program</Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-3">
            LYKITT <span className="text-yellow-300">Rewards</span>
          </h1>
          <p className="text-lg opacity-90 max-w-xl mx-auto">
            Sip, earn, redeem — every cup brings you closer to amazing rewards. Join 10,000+ LYKITT loyalists!
          </p>
          <Button size="xl" className="mt-6 bg-white text-primary hover:bg-white/90 font-bold">
            <Sparkles className="h-5 w-5 mr-2" /> Join Free Today
          </Button>
        </div>
      </section>

      {/* Points Dashboard Demo */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <Card variant="gradient" className="overflow-hidden">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="text-center md:text-left">
                  <p className="text-sm text-muted-foreground">Your Points</p>
                  <p className="text-5xl font-extrabold gradient-text">{userPoints}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-2xl">{currentTier.icon}</span>
                    <span className="font-bold">{currentTier.name}</span>
                  </div>
                </div>
                {nextTier && (
                  <div className="flex-1 w-full">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress to {nextTier.name} {nextTier.icon}</span>
                      <span className="font-bold">{userPoints}/{nextTier.min} pts</span>
                    </div>
                    <Progress value={(userPoints / nextTier.min) * 100} className="h-3" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {nextTier.min - userPoints} more points to unlock {nextTier.name}!
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tier System */}
      <section className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-3">Loyalty <span className="gradient-text">Tiers</span></h2>
            <p className="text-muted-foreground">Level up and unlock exclusive perks at every tier.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier) => (
              <Card key={tier.name} hover variant={tier.name === currentTier.name ? "gradient" : "elevated"} className={tier.name === currentTier.name ? "ring-2 ring-primary" : ""}>
                <CardContent className="p-6">
                  <div className="text-4xl mb-3">{tier.icon}</div>
                  <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
                  <p className="text-xs text-muted-foreground mb-4">{tier.min.toLocaleString()}+ points</p>
                  <ul className="space-y-2">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-sm">
                        <Star className="h-3 w-3 text-primary mt-1 flex-shrink-0" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  {tier.name === currentTier.name && (
                    <Badge className="mt-4 bg-primary text-primary-foreground border-none">Current Tier</Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Earn */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-3">Ways to <span className="gradient-text">Earn</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {earnMethods.map(({ icon: Icon, title, desc, multiplier }) => (
              <Card key={title} hover variant="elevated">
                <CardContent className="p-6 flex gap-4">
                  <div className="h-12 w-12 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold">{title}</h4>
                      <Badge variant="outline" className="text-xs">{multiplier}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards Catalog */}
      <section className="section-padding gradient-bg-soft">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-3">Redeem <span className="gradient-text">Rewards</span></h2>
            <p className="text-muted-foreground">Use your points for amazing LYKITT goodies!</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {rewards.map((reward) => (
              <Card key={reward.name} hover variant="elevated">
                <CardContent className="p-5 text-center">
                  <div className="text-4xl mb-3">{reward.icon}</div>
                  <h4 className="font-semibold text-sm mb-2">{reward.name}</h4>
                  <Badge variant="secondary" className="mb-3">{reward.points.toLocaleString()} pts</Badge>
                  <Button variant={userPoints >= reward.points ? "gradient" : "outline"} size="sm" className="w-full" disabled={userPoints < reward.points}>
                    {userPoints >= reward.points ? "Redeem" : "Need more"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-bg py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <Trophy className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Start Earning Today!</h2>
          <p className="text-lg opacity-90 mb-6 max-w-lg mx-auto">Sign up for free, start shopping, and watch your rewards grow. It's that simple.</p>
          <Button size="xl" className="bg-white text-primary hover:bg-white/90 font-bold">
            <Crown className="h-5 w-5 mr-2" /> Create My Account
          </Button>
        </div>
      </section>
    </AirLayout>
  );
};

export default AirLoyalty;
