import { motion } from "framer-motion";
import {
  CloudIcon,
  CurrencyDollarIcon,
  BoltIcon,
  ServerIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
  GlobeAltIcon
} from "@heroicons/react/24/outline";

export default function Docs() {
  const sections = [
    {
      id: "what-is-sail",
      title: "What is SAIL?",
      icon: <CloudIcon className="h-8 w-8 text-blue-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            <strong className="text-white">SAIL (Serverless Architecture Integration Layer)</strong> is an intelligent
            deployment platform that automatically transforms traditional applications into cloud-native architectures.
            It analyzes your project, detects the technology stack, and deploys it to AWS with zero configuration required.
          </p>
          <p className="text-gray-300 leading-relaxed">
            SAIL 3.0 supports <strong className="text-white">multi-framework deployments</strong> including static sites, Spring Boot (Maven/Gradle),
            Node.js, Python, and Go applications. Choose between <strong className="text-white">serverless</strong> (Lambda + API Gateway)
            or <strong className="text-white">containerized</strong> (ECS Fargate + ALB + RDS) deployment modes based on your needs.
          </p>
        </div>
      )
    },
    {
      id: "deployment-modes",
      title: "Deployment Modes: Serverless vs Containerized",
      icon: <CpuChipIcon className="h-8 w-8 text-purple-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            SAIL 3.0 offers two deployment architectures optimized for different use cases:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-purple-900/20 border border-purple-700 rounded-lg p-6">
              <h4 className="text-purple-300 font-semibold mb-3 flex items-center gap-2">
                <BoltIcon className="h-5 w-5" /> Serverless (Lambda + API Gateway)
              </h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
                <li><strong>Best for:</strong> Variable/low traffic, event-driven workloads, cost-sensitive projects</li>
                <li><strong>Auto-scales to zero</strong> - no idle costs</li>
                <li><strong>Frameworks:</strong> Static, Spring Boot (Maven/Gradle)</li>
                <li><strong>Cold starts</strong> possible on first request</li>
                <li><strong>Limits:</strong> 15 min max execution, 10GB memory, 6MB payload</li>
              </ul>
            </div>
            <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-6">
              <h4 className="text-blue-300 font-semibold mb-3 flex items-center gap-2">
                <ServerIcon className="h-5 w-5" /> Containerized (ECS Fargate + ALB)
              </h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
                <li><strong>Best for:</strong> Consistent traffic, long-running processes, websockets, custom runtimes</li>
                <li><strong>Always warm</strong> - no cold starts</li>
                <li><strong>Frameworks:</strong> All (Spring Boot, Node.js, Python, Go, Static via Nginx)</li>
                <li><strong>Supports:</strong> RDS databases, custom ports, health checks, rolling deployments</li>
                <li><strong>Free Tier:</strong> 750 hours/month Fargate</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "supported-frameworks",
      title: "Supported Frameworks & Auto-Detection",
      icon: <MagnifyingGlassIcon className="h-8 w-8 text-green-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            SAIL automatically detects your project type by analyzing file structure, build files, and dependencies:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Spring Boot (Maven)", badge: "Serverless + Containerized", files: "pom.xml, mvnw", color: "green" },
              { name: "Spring Boot (Gradle)", badge: "Serverless + Containerized", files: "build.gradle, gradlew", color: "green" },
              { name: "Node.js / Express", badge: "Containerized", files: "package.json, server.js", color: "yellow" },
              { name: "Python / FastAPI", badge: "Containerized", files: "requirements.txt, main.py", color: "blue" },
              { name: "Go / Gin", badge: "Containerized", files: "go.mod, main.go", color: "cyan" },
              { name: "Static Sites", badge: "Serverless + Containerized", files: "index.html, dist/, build/", color: "purple" },
            ].map((fw, i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <h4 className="text-white font-semibold mb-1">{fw.name}</h4>
                <span className="inline-block px-2 py-1 text-xs bg-gray-700 rounded text-gray-300 mb-2">{fw.badge}</span>
                <p className="text-gray-400 text-xs">Detected via: {fw.files}</p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "how-it-works",
      title: "How SAIL Works",
      icon: <ServerIcon className="h-8 w-8 text-green-400" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Upload & Scan</h4>
                <p className="text-gray-300">
                  Drag & drop your ZIP file. SAIL extracts and analyzes the project structure, detecting framework,
                  build tool, database type, dependencies, and configuration.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Compatibility Check</h4>
                <p className="text-gray-300">
                  SAIL validates deployment readiness - checks for missing files, unsupported dependencies,
                  database compatibility, and required environment variables. Shows warnings before deploy.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Architecture Selection</h4>
                <p className="text-gray-300">
                  Choose Serverless (Lambda) or Containerized (ECS Fargate). For containerized, SAIL generates
                  optimized multi-stage Dockerfiles with health checks and non-root users.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Infrastructure Provisioning</h4>
                <p className="text-gray-300">
                  <strong>Serverless:</strong> S3 + CloudFront (static) or Lambda + API Gateway (Spring Boot)<br/>
                  <strong>Containerized:</strong> ECR → ECS Cluster → Task Definition → Service + ALB Target Group → RDS (optional)
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">5</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Deploy & Verify</h4>
                <p className="text-gray-300">
                  Wait for STEADY_STATE (ECS) or function creation (Lambda). SAIL verifies health endpoints,
                  returns live URLs, and tracks all resources in a rollback ledger for safety.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">6</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Monitor & Manage</h4>
                <p className="text-gray-300">
                  View deployment history, cost estimates, CloudWatch metrics. One-click rollback deletes
                  all AWS resources in reverse order if something goes wrong.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "aws-services",
      title: "AWS Services Used by SAIL 3.0",
      icon: <CloudIcon className="h-8 w-8 text-orange-400" />,
      content: (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><GlobeAltIcon className="h-5 w-5 text-blue-400" /> Amazon S3</h4>
              <p className="text-gray-300 text-sm">Static site hosting, Lambda code storage, Docker build artifacts</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><BoltIcon className="h-5 w-5 text-yellow-400" /> AWS Lambda</h4>
              <p className="text-gray-300 text-sm">Serverless compute for Spring Boot APIs (via Spring Cloud Function Adapter)</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><ServerIcon className="h-5 w-5 text-green-400" /> API Gateway</h4>
              <p className="text-gray-300 text-sm">REST API endpoints, request routing, throttling, CORS</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><CloudIcon className="h-5 w-5 text-orange-400" /> CloudFront</h4>
              <p className="text-gray-300 text-sm">Global CDN with Origin Access Control for private S3 origins</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><CpuChipIcon className="h-5 w-5 text-purple-400" /> ECS Fargate</h4>
              <p className="text-gray-300 text-sm">Serverless containers - no EC2 management, per-second billing</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><ServerIcon className="h-5 w-5 text-blue-400" /> Application Load Balancer</h4>
              <p className="text-gray-300 text-sm">Layer 7 load balancing, health checks, path-based routing</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><ChartBarIcon className="h-5 w-5 text-red-400" /> Amazon RDS</h4>
              <p className="text-gray-300 text-sm">Managed PostgreSQL/MySQL for containerized apps (Week 3)</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><ArrowPathIcon className="h-5 w-5 text-cyan-400" /> ECR</h4>
              <p className="text-gray-300 text-sm">Private Docker registry with image scanning and lifecycle policies</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2"><ChartBarIcon className="h-5 w-5 text-green-400" /> CloudWatch</h4>
              <p className="text-gray-300 text-sm">Logs, metrics, alarms, and dashboards for monitoring (Week 4)</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "cost-effectiveness",
      title: "Cost Effectiveness & Free Tier Optimization",
      icon: <CurrencyDollarIcon className="h-8 w-8 text-green-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            SAIL 3.0 is designed to maximize <strong className="text-white">AWS Free Tier</strong> usage for development and low-traffic apps:
          </p>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h4 className="text-white font-semibold mb-4">Monthly Free Tier Coverage (12 months + Always Free):</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">Lambda: 1M requests + 400K GB-sec</span>
                <span className="text-green-400 font-semibold">Free</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">API Gateway: 1M REST API calls</span>
                <span className="text-green-400 font-semibold">Free</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">ECS Fargate: 750 hours (Linux x86)</span>
                <span className="text-green-400 font-semibold">Free</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">RDS: 750 hours db.t3.micro + 20GB storage</span>
                <span className="text-green-400 font-semibold">Free</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">CloudFront: 1TB data transfer + 10M requests</span>
                <span className="text-green-400 font-semibold">Free</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">S3: 5GB standard storage + 20K GET requests</span>
                <span className="text-green-400 font-semibold">Free</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">CloudWatch: 10 custom metrics + 5GB logs</span>
                <span className="text-green-400 font-semibold">Free</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-white font-semibold">Total Potential Savings</span>
                <span className="text-green-400 font-bold text-lg">$15-50/month for typical apps</span>
              </div>
            </div>
          </div>
          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
            <h4 className="text-blue-300 font-semibold mb-2">Cost Comparison (Monthly Estimate):</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-gray-800 rounded p-4 border border-gray-700">
                <h5 className="text-red-400 font-semibold mb-2">Traditional EC2 (t3.medium)</h5>
                <p className="text-gray-300">~$30-50/month (24/7)</p>
              </div>
              <div className="bg-gray-800 rounded p-4 border border-gray-700">
                <h5 className="text-yellow-400 font-semibold mb-2">Serverless SAIL</h5>
                <p className="text-gray-300">~$0-5/month (pay-per-use)</p>
              </div>
              <div className="bg-gray-800 rounded p-4 border border-gray-700">
                <h5 className="text-green-400 font-semibold mb-2">Containerized SAIL (Fargate)</h5>
                <p className="text-gray-300">~$0-15/month (Free Tier eligible)</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "containerized-details",
      title: "Containerized Deployment Deep Dive",
      icon: <CpuChipIcon className="h-8 w-8 text-purple-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            The containerized path uses <strong className="text-white">ECS Fargate</strong> for serverless containers with full AWS integration:
          </p>
          <div className="space-y-3">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Auto-Generated Dockerfiles</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li><strong>Multi-stage builds</strong> - minimal final image size</li>
                <li><strong>Framework-optimized</strong> - Maven/Gradle dependency caching, npm install fallback, Go module cache</li>
                <li><strong>Health checks</strong> - wget (Node/Python/Go) or curl (Spring Boot) per framework</li>
                <li><strong>Non-root user</strong> - security best practice</li>
                <li><strong>Port detection</strong> - 8080 (Spring/Go), 3000 (Node), 8000 (Python)</li>
              </ul>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">ECS Service Configuration</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li><strong>Launch Type:</strong> FARGATE (serverless, no EC2 management)</li>
                <li><strong>Network Mode:</strong> AWSVPC (dedicated ENI, security groups per task)</li>
                <li><strong>Load Balancer:</strong> ALB with target group health checks</li>
                <li><strong>Service Discovery:</strong> CloudWatch Logs group per project</li>
                <li><strong>Rollout:</strong> Circuit breaker + consecutive healthy checks fallback</li>
                <li><strong>Auto-scaling:</strong> Configurable desired count (default: 1)</li>
              </ul>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Rollback Safety</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Every deployment tracked in <strong>Rollback Ledger</strong> (DynamoDB)</li>
                <li>Resources tagged with projectId for identification</li>
                <li>Reverse-order cleanup: Service → Task Def → ECR Image → Repo → Log Group</li>
                <li>One-click rollback from deployment history</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "security",
      title: "Security & Best Practices",
      icon: <ShieldCheckIcon className="h-8 w-8 text-blue-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            SAIL implements <strong className="text-white">AWS security best practices</strong> by default:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">IAM Least Privilege</h4>
              <p className="text-gray-300 text-sm">Dedicated roles per service: lambda-execution, ecs-task-execution, ecs-task, codebuild</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">HTTPS by Default</h4>
              <p className="text-gray-300 text-sm">CloudFront (TLS 1.2+) for static, ALB with ACM certs for containerized</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">VPC Isolation</h4>
              <p className="text-gray-300 text-sm">Private subnets for ECS tasks, public subnets only for ALB/NAT</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Secrets Management</h4>
              <p className="text-gray-300 text-sm">Environment variables injected at runtime, never stored in images</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">ECR Image Scanning</h4>
              <p className="text-gray-300 text-sm">Automatic vulnerability scanning on push, findings in AWS Inspector</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Security Groups</h4>
              <p className="text-gray-300 text-sm">ALB SG (80/443 from internet), ECS SG (port from ALB SG only), RDS SG (from ECS SG)</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "getting-started",
      title: "Getting Started Checklist",
      icon: <ChartBarIcon className="h-8 w-8 text-purple-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            Before deploying with SAIL, ensure you have:
          </p>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="space-y-3">
              {[
                "AWS Account with billing enabled",
                "IAM user/role with: S3, Lambda, API Gateway, CloudFront, ECS, ECR, EC2, RDS, CloudWatch, IAM, STS permissions",
                "VPC with 2+ public subnets (for ALB) and 2+ private subnets (for ECS/RDS) in different AZs",
                "Security groups: ALB (80/443 inbound), ECS (port from ALB SG), RDS (from ECS SG)",
                "IAM Roles: sail-lambda-execution-role, sail-ecs-task-execution-role, sail-ecs-task-role",
                "ECR repository permissions for sail-deployer user",
                "ACM certificate in target region (for custom domains)",
                "SNS topic for deployment alerts (optional)",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 mt-0.5 bg-green-600 rounded border-2 border-gray-700"></div>
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            <strong>Note:</strong> CloudFront requires account verification for OAC (Origin Access Control).
            Contact AWS Support if you hit "Account must be verified" errors on static deployments.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 py-16">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            SAIL 3.0 Documentation
          </h1>
          <p className="text-xl text-gray-400">
            Multi-framework • Serverless + Containerized • AWS Native • Free Tier Optimized
          </p>
        </motion.div>

        {/* Table of Contents */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-xl p-6 mb-12 border border-gray-700"
        >
          <h2 className="text-white font-semibold mb-4">Table of Contents</h2>
          <ul className="space-y-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-blue-400 hover:text-blue-300 transition flex items-center gap-2"
                >
                  <span className="text-gray-500">{index + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-gray-800 rounded-xl p-8 border border-gray-700 scroll-mt-20"
            >
              <div className="flex items-center gap-4 mb-6">
                {section.icon}
                <h2 className="text-2xl font-bold text-white">{section.title}</h2>
              </div>
              <div className="text-gray-300">
                {section.content}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-8 border border-blue-700"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Deploy?</h3>
          <p className="text-gray-300 mb-6">
            Upload your project and deploy to AWS in minutes — serverless or containerized
          </p>
          <a
            href="/upload"
            className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
          >
            Get Started Now
          </a>
        </motion.div>
      </div>
    </div>
  );
}