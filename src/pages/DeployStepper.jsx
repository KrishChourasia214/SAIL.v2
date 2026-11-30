import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, CpuChipIcon, ServerStackIcon } from "@heroicons/react/24/solid";
import { useLocation, useNavigate } from "react-router-dom";
import { scanProject, deployStatic, deploySpring, deploySpringBootMaven, deploySpringBootGradle, deployContainerized } from "../services/api";

export default function DeployStepper() {
  const navigate = useNavigate();
  const location = useLocation();

  // Project info from Upload Page
  const { projectId, fileName, sizeMB } = location.state || {};

  // Stepper states
  const steps = [
    { id: "extract", label: "Extracting project files" },
    { id: "scan", label: "Detecting architecture" },
    { id: "architecture", label: "Choosing deployment architecture" },
    { id: "warnings", label: "Checking deployment compatibility" },
    { id: "config", label: "Configuring environment variables" },
    { id: "upload", label: "Uploading to AWS" },
    { id: "deploy", label: "Deploying stack" },
    { id: "finalize", label: "Finalizing deployment" },
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [scanResult, setScanResult] = useState(null);
  const [deployResult, setDeployResult] = useState(null);
  const [error, setError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showWarnings, setShowWarnings] = useState(false);
  const [envVars, setEnvVars] = useState({});
  const [envVarsSubmitted, setEnvVarsSubmitted] = useState(false);
  const [architecture, setArchitecture] = useState(null); // "serverless" or "containerized"
  const [showArchitectureChoice, setShowArchitectureChoice] = useState(false);
  const [architectureSubmitted, setArchitectureSubmitted] = useState(false);

  // Refs for wait functions to avoid stale closures
  const showWarningsRef = useRef(showWarnings);
  const envVarsSubmittedRef = useRef(envVarsSubmitted);
  const architectureSubmittedRef = useRef(architectureSubmitted);
  const architectureRef = useRef(architecture);

  showWarningsRef.current = showWarnings;
  envVarsSubmittedRef.current = envVarsSubmitted;
  architectureSubmittedRef.current = architectureSubmitted;
  architectureRef.current = architecture;

  // Ref to track which projectId has been processed to prevent duplicate calls
  const processedProjectIdRef = useRef(null);
  const deploymentInProgressRef = useRef(false);

  useEffect(() => {
    // Guard: Don't run if no projectId, already processed this projectId, or already in progress
    if (!projectId || processedProjectIdRef.current === projectId || deploymentInProgressRef.current) {
      return;
    }

    const processDeployment = async () => {
      // Mark this projectId as processed and deployment as in progress
      processedProjectIdRef.current = projectId;
      deploymentInProgressRef.current = true;
      setIsProcessing(true);
      setError(null);

      try {
        // Step 1: Extract (simulated, already done during upload)
        await new Promise((resolve) => setTimeout(resolve, 800));
        setCurrentStep(1);

        // Step 2: Scan project
        await new Promise((resolve) => setTimeout(resolve, 500));
        const scan = await scanProject(projectId);
        setScanResult(scan);
        setCurrentStep(2);

        // Step 3: Architecture Choice (for containerizable frameworks)
        const containerizableTypes = ["SPRINGBOOT_MAVEN", "SPRINGBOOT_GRADLE", "NODEJS", "PYTHON", "GOLANG"];
        const isContainerizable = containerizableTypes.includes(scan.projectType);

        if (isContainerizable) {
          await new Promise((resolve) => setTimeout(resolve, 400));
          setCurrentStep(3);
          setShowArchitectureChoice(true);
          await waitForArchitectureChoice();
        }

        // Check if there are any warnings to show
        const hasWarnings = scan.warnings && scan.warnings.length > 0;
        const hasBlockingWarnings = scan.warnings?.some(w => w.severity === "ERROR") ?? false;

        // Dynamically calculate step indices based on which steps are executed
        let currentStepIndex = isContainerizable ? 3 : 2; // After architecture or scan

        // Step: Check warnings (only if there are warnings)
        if (hasWarnings) {
          currentStepIndex++;
          await new Promise((resolve) => setTimeout(resolve, 400));
          setCurrentStep(currentStepIndex);

          // Show warnings to user
          setShowWarnings(true);
          // Wait for user to acknowledge warnings
          await waitForUserAcknowledgement();
        }

        if (hasBlockingWarnings) {
          throw new Error("Deployment blocked by ERROR-level warnings. Please resolve them first.");
        }

        // Step: Configure environment variables (if needed)
        const missingEnvVars = scan.warnings?.filter(w => w.code === "MISSING_ENV_VAR") ?? [];
        if (missingEnvVars.length > 0) {
          currentStepIndex++;
          await new Promise((resolve) => setTimeout(resolve, 400));
          setCurrentStep(currentStepIndex);

          // Initialize env vars with empty strings
          const initialEnvVars = {};
          missingEnvVars.forEach(w => {
            initialEnvVars[w.configKey] = "";
          });
          setEnvVars(initialEnvVars);
          // Wait for user to fill env vars
          await waitForEnvVars();
        }

        // Step: Upload to AWS (simulated)
        currentStepIndex++;
        await new Promise((resolve) => setTimeout(resolve, 600));
        setCurrentStep(currentStepIndex);

        // Step: Upload to AWS (simulated)
        currentStepIndex++;
        await new Promise((resolve) => setTimeout(resolve, 800));
        setCurrentStep(currentStepIndex);

        // Step: Deploy based on project type and architecture
        currentStepIndex++;
        await new Promise((resolve) => setTimeout(resolve, 500));
        let deploy;

        // Use ref to avoid stale closure - architecture state may have been updated after useEffect ran
        const currentArchitecture = architectureRef.current;

        if (currentArchitecture === "containerized") {
          // Containerized deployment for all supported frameworks
          deploy = await deployContainerized(projectId, envVars);
        } else {
          // Serverless deployment
          if (scan.projectType === "STATIC" || scan.projectType === "STATIC_WITH_API") {
            deploy = await deployStatic(projectId, envVars);
          } else if (scan.projectType === "SPRINGBOOT") {
            deploy = await deploySpring(projectId, envVars);
          } else if (scan.projectType === "SPRINGBOOT_MAVEN") {
            deploy = await deploySpringBootMaven(projectId, envVars);
          } else if (scan.projectType === "SPRINGBOOT_GRADLE") {
            deploy = await deploySpringBootGradle(projectId, envVars);
          } else {
            throw new Error(`Unsupported project type for serverless: ${scan.projectType}`);
          }
        }
        setDeployResult(deploy);

        // Step: Finalize
        currentStepIndex++;
        await new Promise((resolve) => setTimeout(resolve, 500));
        setCurrentStep(currentStepIndex);

        // Navigate to result page after a short delay
        setTimeout(() => {
          navigate("/deployment-result", {
            state: {
              projectId,
              fileName,
              projectType: scan.projectType,
              architecture: architecture,
              scanResult: scan,
              deployResult: deploy,
            },
          });
        }, 1000);
      } catch (err) {
        setError(err.message || "Deployment failed");
        setIsProcessing(false);
        deploymentInProgressRef.current = false;
      }
    };

    // Helper to wait for user to acknowledge warnings
    const waitForUserAcknowledgement = () => {
      return new Promise((resolve) => {
        const checkInterval = setInterval(() => {
          if (!showWarningsRef.current) {
            clearInterval(checkInterval);
            resolve();
          }
        }, 500);
      });
    };

    // Helper to wait for user to submit env vars
    const waitForEnvVars = () => {
      return new Promise((resolve) => {
        const checkInterval = setInterval(() => {
          if (envVarsSubmittedRef.current) {
            clearInterval(checkInterval);
            resolve();
          }
        }, 500);
      });
    };

    // Helper to wait for user to choose architecture
    const waitForArchitectureChoice = () => {
      return new Promise((resolve) => {
        const checkInterval = setInterval(() => {
          if (architectureSubmittedRef.current) {
            clearInterval(checkInterval);
            resolve();
          }
        }, 500);
      });
    };

    processDeployment();

    // Cleanup function to reset if component unmounts
    return () => {
      // Only reset if we haven't completed deployment
      if (deploymentInProgressRef.current) {
        deploymentInProgressRef.current = false;
      }
    };
  }, [projectId, navigate, fileName, showWarnings, envVarsSubmitted]);

  if (!projectId) {
    return (
      <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-4">
            ❗ No project data found.
          </p>
          <button
            onClick={() => navigate("/upload")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Go to Upload
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-10">
        
        <h1 className="text-3xl font-extrabold mb-2 text-gray-900 dark:text-white">
          Analyzing Your Project
        </h1>

        <p className="text-gray-600 dark:text-gray-300 mb-8">
          SAIL is preparing your project for serverless deployment.
        </p>

        {/* Project Details */}
        <div className="bg-indigo-50 dark:bg-gray-700 px-6 py-4 rounded-xl mb-10">
          <p className="text-gray-800 dark:text-white font-semibold">
            Project: <span className="text-blue-600">{fileName}</span>
          </p>
          {sizeMB && (
            <p className="text-gray-800 dark:text-white font-semibold">
              Size: <span className="text-blue-600">{sizeMB.toFixed(2)} MB</span>
            </p>
          )}
          {scanResult && (
            <p className="text-gray-800 dark:text-white font-semibold">
              Type: <span className="text-blue-600">{scanResult.projectType}</span>
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3"
          >
            <XCircleIcon className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <div>
              <p className="text-red-800 dark:text-red-200 font-semibold">Deployment Failed</p>
              <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Stepper */}
        <div className="space-y-6">
          {steps.map((step, index) => {
            const active = index === currentStep && !error;
            const completed = index < currentStep;
            const failed = error && index === currentStep;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-4 p-4 rounded-xl border transition ${
                  failed
                    ? "bg-red-100 dark:bg-red-900/30 border-red-600"
                    : completed
                    ? "bg-green-100 dark:bg-green-700 border-green-600"
                    : active
                    ? "bg-blue-100 dark:bg-blue-700 border-blue-600"
                    : "bg-gray-100 dark:bg-gray-800 border-gray-500"
                }`}
              >
                {/* Status Icon */}
                {failed ? (
                  <XCircleIcon className="h-7 w-7 text-red-600 dark:text-red-300" />
                ) : completed ? (
                  <CheckCircleIcon className="h-7 w-7 text-green-600 dark:text-green-300" />
                ) : active ? (
                  <motion.div
                    className="h-5 w-5 border-4 border-blue-600 dark:border-blue-300 border-t-transparent rounded-full animate-spin"
                  />
                ) : (
                  <div className="h-5 w-5 rounded-full bg-gray-400 dark:bg-gray-600" />
                )}

                {/* Step Text */}
                <p
                  className={`text-lg font-medium ${
                    failed
                      ? "text-red-700 dark:text-red-200"
                      : completed
                      ? "text-green-700 dark:text-green-200"
                      : active
                      ? "text-blue-700 dark:text-blue-200"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {step.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Warnings Modal/Section */}
        {showWarnings && scanResult?.warnings && scanResult.warnings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 p-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl"
          >
            <div className="flex items-start gap-3">
              <ExclamationTriangleIcon className="h-6 w-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-200 mb-3">
                  ⚠️ Deployment Compatibility Warnings
                </h3>
                <p className="text-amber-700 dark:text-amber-300 text-sm mb-4">
                  SAIL detected potential issues that may affect your deployment. Review each warning:
                </p>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {scanResult.warnings.map((warning, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border-l-4 ${
                        warning.severity === "ERROR"
                          ? "bg-red-50 dark:bg-red-900/20 border-red-500"
                          : warning.severity === "WARNING"
                          ? "bg-amber-50 dark:bg-amber-900/20 border-amber-500"
                          : "bg-blue-50 dark:bg-blue-900/20 border-blue-500"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                              warning.severity === "ERROR"
                                ? "bg-red-100 dark:bg-red-900 text-red-700"
                                : warning.severity === "WARNING"
                                ? "bg-amber-100 dark:bg-amber-900 text-amber-700"
                                : "bg-blue-100 dark:bg-blue-900 text-blue-700"
                            }`}>
                              {warning.severity}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{warning.code}</span>
                          </div>
                          <p className="text-sm text-gray-800 dark:text-gray-200 mb-2">{warning.message}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            💡 {warning.fixHint}
                          </p>
                          {warning.configKey && (
                            <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-1">
                              Config: {warning.configKey}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => {
                      // Check if there are ERROR warnings - if so, navigate back to upload
                      const hasErrors = scanResult.warnings.some(w => w.severity === "ERROR");
                      if (hasErrors) {
                        navigate("/upload");
                      } else {
                        setShowWarnings(false);
                      }
                    }}
                    className="flex-1 py-2 px-4 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition"
                  >
                    {scanResult.warnings.some(w => w.severity === "ERROR") ? "Go Back & Fix" : "Continue Anyway"}
                  </button>
                  <button
                    onClick={() => setShowWarnings(false)}
                    className="flex-1 py-2 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium rounded-lg transition"
                    disabled={scanResult.warnings.some(w => w.severity === "ERROR")}
                  >
                    Acknowledge & Continue
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Architecture Choice Section */}
        {showArchitectureChoice && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 p-6 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl"
          >
            <div className="flex items-start gap-3">
              <CpuChipIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-indigo-800 dark:text-indigo-200 mb-3">
                  🏗️ Choose Deployment Architecture
                </h3>
                <p className="text-indigo-700 dark:text-indigo-300 text-sm mb-4">
                  SAIL detected a <span className="font-mono">{scanResult.projectType}</span> project.
                  Choose how you want to deploy it:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Serverless Option */}
                  <button
                    onClick={() => {
                      setArchitecture("serverless");
                      setArchitectureSubmitted(true);
                      setShowArchitectureChoice(false);
                    }}
                    disabled={architectureSubmitted}
                    className={`p-5 rounded-xl border-2 transition-all text-left ${
                      architecture === "serverless"
                        ? "border-indigo-500 bg-indigo-100 dark:bg-indigo-900/30"
                        : "border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                        <ServerStackIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <span className="text-xl font-bold text-gray-900 dark:text-white">Serverless (Lambda)</span>
                    </div>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>✓ Zero infrastructure management</li>
                      <li>✓ Pay per request (Free Tier friendly)</li>
                      <li>✓ Auto-scales to zero</li>
                      <li>✗ Cold starts</li>
                      <li>✗ 15 min timeout limit</li>
                      <li>✗ 10GB package size limit</li>
                    </ul>
                  </button>

                  {/* Containerized Option */}
                  <button
                    onClick={() => {
                      setArchitecture("containerized");
                      setArchitectureSubmitted(true);
                      setShowArchitectureChoice(false);
                    }}
                    disabled={architectureSubmitted}
                    className={`p-5 rounded-xl border-2 transition-all text-left ${
                      architecture === "containerized"
                        ? "border-indigo-500 bg-indigo-100 dark:bg-indigo-900/30"
                        : "border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                        <CpuChipIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <span className="text-xl font-bold text-gray-900 dark:text-white">Containerized (ECS)</span>
                    </div>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>✓ Full control over runtime</li>
                      <li>✓ No timeout limits</li>
                      <li>✓ Larger applications supported</li>
                      <li>✓ Persistent connections / WebSockets</li>
                      <li>✗ EC2 instances to manage</li>
                      <li>✗ Always-on costs (unless Fargate)</li>
                    </ul>
                  </button>
                </div>

                <div className="mt-4 flex gap-3 justify-end">
                  <button
                    onClick={() => {
                      // Allow going back to re-choose
                      setArchitecture(null);
                      setArchitectureSubmitted(false);
                    }}
                    disabled={!architectureSubmitted}
                    className="py-2 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium rounded-lg transition"
                  >
                    Change Choice
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Environment Variables Configuration Section */}
        {currentStep === 3 && Object.keys(envVars).length > 0 && !envVarsSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl"
          >
            <div className="flex items-start gap-3">
              <InformationCircleIcon className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-3">
                  🔐 Configure Environment Variables
                </h3>
                <p className="text-blue-700 dark:text-blue-300 text-sm mb-4">
                  The following environment variables were detected as placeholders in your project configuration.
                  Provide values to pass them to your Lambda function:
                </p>
                <div className="space-y-4 max-h-60 overflow-y-auto">
                  {Object.entries(envVars).map(([key, value]) => (
                    <div key={key} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {key}
                      </label>
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => setEnvVars({ ...envVars, [key]: e.target.value })}
                        placeholder={`Enter value for ${key}`}
                        className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-3 justify-end">
                  <button
                    onClick={() => setEnvVarsSubmitted(true)}
                    className="py-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
                    disabled={Object.values(envVars).some(v => !v.trim())}
                  >
                    Save & Continue Deployment
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm">
          {error ? (
            <div className="space-y-4">
              <p>Deployment encountered an error. Please try again.</p>
              <button
                onClick={() => navigate("/upload")}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Upload Again
              </button>
            </div>
          ) : (
            <p>Please wait while SAIL processes your project...</p>
          )}
        </div>
      </div>
    </div>
  );
}
