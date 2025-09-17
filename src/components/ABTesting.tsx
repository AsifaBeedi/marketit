import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Loader2, Send, RefreshCw, Brain, Target } from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  description: string;
  target_audience?: string;
}

interface ProductDetails {
  name: string;
  description: string;
  price: string;
  features: string;
  benefits: string;
  offer: string;
}

interface GeneratedVariant {
  id: string;
  text: string;
  performance?: {
    sent: number;
    delivered: number;
    read: number;
    replied: number;
  };
}

export function ABTesting() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [variants, setVariants] = useState<GeneratedVariant[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [targetAudience, setTargetAudience] = useState('young adults');
  const [customerCount, setCustomerCount] = useState(100);
  const [isSending, setIsSending] = useState(false);
  const [productDetails, setProductDetails] = useState<ProductDetails>({
    name: '',
    description: '',
    price: '',
    features: '',
    benefits: '',
    offer: ''
  });

  // Mock campaigns for now - you can replace with real data
  useEffect(() => {
    setCampaigns([
      { id: '1', name: 'Summer Sale', description: '20% off promotion', target_audience: 'young adults' },
      { id: '2', name: 'Flash Sale', description: '50% off limited time', target_audience: 'bargain hunters' },
      { id: '3', name: 'New Product Launch', description: 'Introducing our latest product', target_audience: 'tech enthusiasts' },
      { id: '4', name: 'Black Friday Deal', description: 'Biggest sale of the year', target_audience: 'deal seekers' },
      { id: '5', name: 'Welcome Series', description: 'Welcome new customers', target_audience: 'new customers' }
    ]);
  }, []);

  const generateVariants = async () => {
    if (!selectedCampaign) return;

    setIsGenerating(true);
    try {
      console.log('Generating variants for campaign:', selectedCampaign);
      console.log('Product details:', productDetails);
      console.log('Target audience:', targetAudience);
      
      const requestBody = {
        task: 'generate_variants',
        campaign: {
          name: selectedCampaign.name,
          description: selectedCampaign.description
        },
        product: productDetails,
        context: {
          target_audience: targetAudience,
          platform: 'WhatsApp'
        }
      };
      
      console.log('Request body:', requestBody);
      
      const response = await fetch('http://localhost:3001/ab-agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);
      
      // Extract variants from our updated backend response
      let variantTexts: string[] = [];
      
      if (data.variants) {
        // Our backend now returns cleaned variants directly
        variantTexts = data.variants;
      } else if (data.raw_content) {
        // Fallback if parsing failed on backend
        variantTexts = [data.raw_content];
      } else {
        // Default fallback variants
        variantTexts = [
          `🎉 ${selectedCampaign.name}! ${selectedCampaign.description}. Don't miss out!`,
          `Hey! ${selectedCampaign.description} - Limited time only! 🔥`,
          `Special offer: ${selectedCampaign.description}. Act now! ⚡`
        ];
      }

      const generatedVariants: GeneratedVariant[] = variantTexts.map((text, index) => ({
        id: `variant-${index + 1}`,
        text,
        performance: {
          sent: 0,
          delivered: 0,
          read: 0,
          replied: 0
        }
      }));

      setVariants(generatedVariants);
    } catch (error) {
      console.error('Error generating variants:', error);
      console.error('Error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      
      // Show user-friendly error message
      alert(`Failed to generate AI variants: ${error.message}. Using fallback variants.`);
      
      // Fallback variants
      setVariants([
        {
          id: 'variant-1',
          text: `🎉 ${selectedCampaign.name}! ${selectedCampaign.description}. Don't miss out!`,
          performance: { sent: 0, delivered: 0, read: 0, replied: 0 }
        },
        {
          id: 'variant-2',
          text: `Hey! ${selectedCampaign.description} - Limited time only! 🔥`,
          performance: { sent: 0, delivered: 0, read: 0, replied: 0 }
        },
        {
          id: 'variant-3',
          text: `Special offer: ${selectedCampaign.description}. Act now! ⚡`,
          performance: { sent: 0, delivered: 0, read: 0, replied: 0 }
        }
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const sendToWhatsApp = async (variantId: string) => {
    setIsSending(true);
    try {
      // Simulate sending to WhatsApp
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update variant performance with random simulation
      const delivered = Math.floor(customerCount * 0.95);
      const read = Math.floor(delivered * 0.8);
      const replied = Math.floor(read * 0.15);
      
      setVariants(prev => prev.map(variant => 
        variant.id === variantId 
          ? { 
              ...variant, 
              performance: { 
                sent: customerCount,
                delivered,
                read,
                replied
              } 
            }
          : variant
      ));
      
      console.log(`Sent variant ${variantId} to ${customerCount} customers`);
    } catch (error) {
      console.error('Error sending to WhatsApp:', error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Brain className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">AI-Powered A/B Testing</h1>
            <p className="text-muted-foreground">Agentic reinforcement learning for WhatsApp campaigns</p>
          </div>
        </div>
        <Badge variant="secondary" className="flex items-center gap-1">
          <Target className="w-3 h-3" />
          Agentic RL
        </Badge>
      </div>

      {/* Campaign Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5" />
            Campaign Setup
          </CardTitle>
          <CardDescription>Choose a campaign and generate AI-powered message variants</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="campaign">Campaign</Label>
              <Select onValueChange={(value) => {
                const campaign = campaigns.find(c => c.id === value);
                setSelectedCampaign(campaign || null);
                setVariants([]); // Clear previous variants
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a campaign" />
                </SelectTrigger>
                <SelectContent>
                  {campaigns.map((campaign) => (
                    <SelectItem key={campaign.id} value={campaign.id}>
                      {campaign.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="audience">Target Audience</Label>
              <Input
                id="audience"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="young adults, professionals, etc."
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button 
              onClick={generateVariants} 
              disabled={!selectedCampaign || isGenerating}
              className="flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4" />
                  Generate AI Variants
                </>
              )}
            </Button>
            
            {selectedCampaign && (
              <div className="text-sm text-muted-foreground">
                Campaign: <strong>{selectedCampaign.name}</strong> - {selectedCampaign.description}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Product Details Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Product Details
          </CardTitle>
          <CardDescription>Provide detailed product information for better AI-generated variants</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="productName">Product Name</Label>
              <Input
                id="productName"
                value={productDetails.name}
                onChange={(e) => setProductDetails(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Premium Wireless Headphones"
              />
            </div>
            
            <div>
              <Label htmlFor="productPrice">Price</Label>
              <Input
                id="productPrice"
                value={productDetails.price}
                onChange={(e) => setProductDetails(prev => ({ ...prev, price: e.target.value }))}
                placeholder="e.g., $99, ₹5999, 20% off"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="productDescription">Product Description</Label>
            <Textarea
              id="productDescription"
              value={productDetails.description}
              onChange={(e) => setProductDetails(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Brief description of your product..."
              className="min-h-[80px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="productFeatures">Key Features</Label>
              <Textarea
                id="productFeatures"
                value={productDetails.features}
                onChange={(e) => setProductDetails(prev => ({ ...prev, features: e.target.value }))}
                placeholder="e.g., Noise cancellation, 30hr battery, Bluetooth 5.0"
                className="min-h-[80px]"
              />
            </div>
            
            <div>
              <Label htmlFor="productBenefits">Benefits</Label>
              <Textarea
                id="productBenefits"
                value={productDetails.benefits}
                onChange={(e) => setProductDetails(prev => ({ ...prev, benefits: e.target.value }))}
                placeholder="e.g., Crystal clear calls, All-day comfort, Seamless connectivity"
                className="min-h-[80px]"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="productOffer">Special Offer/Promotion</Label>
            <Input
              id="productOffer"
              value={productDetails.offer}
              onChange={(e) => setProductDetails(prev => ({ ...prev, offer: e.target.value }))}
              placeholder="e.g., Limited time 20% off, Free shipping, Buy 1 Get 1"
            />
          </div>
        </CardContent>
      </Card>

      {/* Generated Variants */}
      {variants.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Generated Message Variants
            </CardTitle>
            <CardDescription>AI-generated WhatsApp message variants for A/B testing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {variants.map((variant, index) => (
                <Card key={variant.id} className="relative border-l-4 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center justify-between">
                      Variant {String.fromCharCode(65 + index)}
                      <Badge variant="outline" className="text-xs">
                        AI Generated
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      value={variant.text}
                      onChange={(e) => {
                        setVariants(prev => prev.map(v => 
                          v.id === variant.id ? { ...v, text: e.target.value } : v
                        ));
                      }}
                      className="min-h-[100px] text-sm"
                      placeholder="Message content..."
                    />
                    
                    {variant.performance && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-medium text-muted-foreground">Performance</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-muted p-2 rounded">
                            <div className="font-medium">Sent</div>
                            <div className="text-lg font-bold">{variant.performance.sent}</div>
                          </div>
                          <div className="bg-muted p-2 rounded">
                            <div className="font-medium">Delivered</div>
                            <div className="text-lg font-bold">{variant.performance.delivered}</div>
                          </div>
                          <div className="bg-muted p-2 rounded">
                            <div className="font-medium">Read</div>
                            <div className="text-lg font-bold">{variant.performance.read}</div>
                          </div>
                          <div className="bg-muted p-2 rounded">
                            <div className="font-medium">Replied</div>
                            <div className="text-lg font-bold">{variant.performance.replied}</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Send to WhatsApp */}
      {variants.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="w-5 h-5" />
              Send to WhatsApp
            </CardTitle>
            <CardDescription>Select number of customers and send your variants</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div>
                <Label htmlFor="customers">Number of Customers</Label>
                <Input
                  id="customers"
                  type="number"
                  value={customerCount}
                  onChange={(e) => setCustomerCount(Number(e.target.value))}
                  className="w-32"
                  min="1"
                  max="10000"
                />
              </div>
              <div className="text-sm text-muted-foreground">
                Each variant will be sent to this many customers for A/B testing
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {variants.map((variant, index) => (
                <Button
                  key={variant.id}
                  onClick={() => sendToWhatsApp(variant.id)}
                  disabled={isSending}
                  variant="outline"
                  className="flex items-center gap-3 h-auto p-4 text-left justify-start"
                >
                  {isSending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <div className="flex-1">
                    <div className="font-medium">Send Variant {String.fromCharCode(65 + index)}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {variant.text.substring(0, 50)}...
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}