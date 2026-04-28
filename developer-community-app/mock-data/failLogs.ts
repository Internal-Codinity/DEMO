"use client"

export const failLogs = [
  {
    id: "fail1",
    author: {
      name: "Sarah Chen",
      username: "sarahcodes",
      avatar: "/placeholder.svg?height=40&width=40&text=SC",
    },
    date: "2 days ago",
    projectName: "CodeCraft",
    title: "Oops: Massive Memory Leak in Production",
    problem: "Our app was crashing randomly in production with memory-related errors.",
    attempt:
      "Initially, I thought it was a server-side issue and spent two days debugging our Node.js API. I added memory monitoring and even deployed a fix that added garbage collection hints.",
    insight:
      "It turned out to be a classic React error - I was creating new event listeners in useEffect without cleaning them up properly! The memory leak was entirely on the client side. This taught me to always verify my assumptions before diving deep into debugging.",
    codeSnippet: `// The problematic code
useEffect(() => {
  window.addEventListener('resize', handleResize);
  // Missing cleanup function!
}, []);

// The fix
useEffect(() => {
  window.addEventListener('resize', handleResize);
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);`,
    tags: ["react", "memory-leak", "useEffect"],
    upvotes: 87,
    comments: 12,
  },
  {
    id: "fail2",
    author: {
      name: "Alex Rivera",
      username: "alexdev",
      avatar: "/placeholder.svg?height=40&width=40&text=AR",
    },
    date: "1 week ago",
    projectName: "DataViz",
    title: "Never Again: Data Visualization Performance Disaster",
    problem:
      "My data visualization library was rendering charts extremely slowly when handling more than 1,000 data points.",
    attempt:
      "I spent days optimizing my React code, memoizing components, and even writing custom hooks to prevent re-renders. Nothing seemed to make a significant difference.",
    insight:
      "The real issue was much more fundamental - I was using SVG for everything, which becomes very slow with large datasets. Switching to Canvas for the data rendering (while keeping SVG for axes and labels) gave me a 50x performance boost. Sometimes the solution isn't about optimizing code, but choosing the right technology for the job.",
    codeSnippet: `// Before: SVG-based rendering (slow with large datasets)
return (
  <svg width={width} height={height}>
    {dataPoints.map((point, i) => (
      <circle
        key={i}
        cx={xScale(point.x)}
        cy={yScale(point.y)}
        r={3}
      />
    ))}
  </svg>
);

// After: Canvas-based point rendering with SVG wrapper
useEffect(() => {
  const ctx = canvasRef.current.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  
  dataPoints.forEach(point => {
    ctx.fillRect(xScale(point.x) - 2, yScale(point.y) - 2, 4, 4);
  });
}, [dataPoints, width, height]);

return (
  <div style={{ position: 'relative' }}>
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: 'absolute' }}
    />
    <svg width={width} height={height}>
      {/* Axes and labels only */}
    </svg>
  </div>
);`,
    tags: ["performance", "dataviz", "canvas"],
    upvotes: 134,
    comments: 28,
  },
  {
    id: "fail3",
    author: {
      name: "Maya Johnson",
      username: "mayacodes",
      avatar: "/placeholder.svg?height=40&width=40&text=MJ",
    },
    date: "2 weeks ago",
    projectName: "AIAssistant",
    title: "Aha! The Prompt Engineering Breakthrough",
    problem:
      "My AI assistant was giving inconsistent and often unhelpful responses. I couldn't figure out why similar prompts would yield such different quality results.",
    attempt:
      "I experimented with dozens of different prompts, tweaking words, adding more context, and trying different model temperatures. The results remained frustratingly inconsistent.",
    insight:
      "The breakthrough came when I realized I was approaching prompting all wrong. Instead of just describing what I wanted, I started using few-shot learning by providing examples of good inputs and outputs within the prompt itself. This dramatically improved consistency. The lesson? Show, don't just tell, when working with AI models.",
    codeSnippet: `// Before: Simple prompting
const response = await model.generate({
  prompt: "Summarize this article in three sentences.",
  temperature: 0.7
});

// After: Few-shot learning with examples
const response = await model.generate({
  prompt: \`
Summarize each article in exactly three sentences that capture the main points.

Article: The European Union has announced new climate goals for 2030. The target aims to reduce emissions by at least 55% compared to 1990 levels. This represents a significant increase from the previous 40% target and will require major changes in energy, transportation, and industry.
Summary: The EU has announced new climate goals targeting a 55% emissions reduction by 2030 compared to 1990 levels. This is a substantial increase from the previous 40% target. The new goals will necessitate significant changes across energy, transportation, and industrial sectors.

Article: \${articleContent}
Summary:
\`,
  temperature: 0.3
});`,
    tags: ["ai", "prompt-engineering", "llm"],
    upvotes: 92,
    comments: 45,
  },
  {
    id: "fail4",
    author: {
      name: "Raj Patel",
      username: "rajdevops",
      avatar: "/placeholder.svg?height=40&width=40&text=RP",
    },
    date: "3 weeks ago",
    projectName: "CloudDeploy",
    title: "Oops: The $5,000 AWS Bill Mistake",
    problem: "I received a shocking $5,000 AWS bill for a project that normally costs less than $100/month to host.",
    attempt:
      "I initially panicked and thought we were being attacked or had a massive traffic spike. I spent hours going through logs and metrics trying to find unusual traffic patterns.",
    insight:
      "The real cause was embarrassingly simple - a testing script I wrote was running in an infinite loop in 20 parallel processes, each making expensive API calls to an AWS service that charges per request. I had no rate limiting or circuit breakers in place. The lesson? Always set up billing alerts, implement proper error handling with backoff strategies, and never deploy testing scripts to production environments without fail-safes.",
    codeSnippet: `// The costly mistake
async function testEndpoint() {
  while (true) { // Infinite loop with no exit condition!
    try {
      await api.makeExpensiveRequest();
      // No delay between requests!
    } catch (error) {
      console.error('Error:', error);
      // No backoff or circuit breaking!
      // Immediately continues the loop on error
    }
  }
}

// Run 20 parallel processes
for (let i = 0; i < 20; i++) {
  testEndpoint();
}

// The fix
async function safeTestEndpoint() {
  let consecutiveErrors = 0;
  const MAX_ERRORS = 5;
  const MAX_REQUESTS = 100;
  let requestCount = 0;
  
  while (requestCount < MAX_REQUESTS) {
    try {
      await api.makeExpensiveRequest();
      // Add delay between requests
      await new Promise(r => setTimeout(r, 1000));
      consecutiveErrors = 0;
      requestCount++;
    } catch (error) {
      console.error('Error:', error);
      consecutiveErrors++;
      
      if (consecutiveErrors >= MAX_ERRORS) {
        console.error('Circuit broken due to too many errors');
        break;
      }
      
      // Exponential backoff
      const backoffTime = Math.pow(2, consecutiveErrors) * 1000;
      console.log(\`Backing off for \${backoffTime}ms\`);
      await new Promise(r => setTimeout(r, backoffTime));
    }
  }
}

// Only run a few processes with limits
for (let i = 0; i < 3; i++) {
  safeTestEndpoint();
}`,
    tags: ["aws", "cloud-costs", "error-handling"],
    upvotes: 215,
    comments: 34,
  },
]
