"use client";

import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { refineBarterSuggestions } from '@/ai/flows/barter-suggestion-refinement';
import { useToast } from '@/hooks/use-toast';

const initialSuggestions = `1. A set of classic hardcover novels.
2. A beginner's watercolour paint set.
3. A used but good condition Nintendo Switch console.
4. A vintage denim jacket (Size L).
5. A subscription to a coffee-of-the-month club.`;

export function BarterSuggestions() {
  const { toast } = useToast();
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [refinementQuery, setRefinementQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRefine = async () => {
    if (!refinementQuery.trim()) {
      toast({
        title: "Query is empty",
        description: "Please enter what you're looking for.",
        variant: 'destructive',
      });
      return;
    }
    
    setIsLoading(true);
    try {
      const result = await refineBarterSuggestions({
        initialSuggestions: suggestions,
        refinementQuery,
      });
      setSuggestions(result.refinedSuggestions);
    } catch (error) {
      console.error('Error refining suggestions:', error);
      toast({
        title: 'Error',
        description: 'Could not refine suggestions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Wand2 className="text-primary" />
          AI Barter Suggestions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-muted/50 rounded-lg">
          <p className="font-semibold mb-2">Potential trades for this item:</p>
          <pre className="text-sm font-body whitespace-pre-wrap">{suggestions}</pre>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">Refine these suggestions:</p>
          <Textarea
            placeholder="e.g., I'm only interested in electronics..."
            value={refinementQuery}
            onChange={(e) => setRefinementQuery(e.target.value)}
          />
          <Button onClick={handleRefine} disabled={isLoading} className="w-full sm:w-auto">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Refine
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
