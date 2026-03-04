import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import HomeEnhanced from "./pages/HomeEnhanced";
import Services from "./pages/Services";
import AIAgents from "./pages/AIAgents";
import Industries from "./pages/Industries";
import Templates from "./pages/Templates";
import About from "./pages/About";
import Integrations from "./pages/Integrations";
import NotFound from "./pages/NotFound";
import AILeadEngine from "./pages/AILeadEngine";
import SmartCRM from "./pages/SmartCRM";
import WorkflowOrchestration from "./pages/WorkflowOrchestration";
import RevenueOperations from "./pages/RevenueOperations";
import AICommunication from "./pages/AICommunication";
import AnalyticsInsights from "./pages/AnalyticsInsights";
import MarketingAutomation from "./pages/MarketingAutomation";
import FinancialAutomation from "./pages/FinancialAutomation";
import CustomAIAgents from "./pages/CustomAIAgents";
import AgenciesSolutions from "./pages/industries/AgenciesSolutions";
import RealEstateSolutions from "./pages/industries/RealEstateSolutions";
import BuildersSolutions from "./pages/industries/BuildersSolutions";
import ConsultantsSolutions from "./pages/industries/ConsultantsSolutions";
import SaaSCompaniesSolutions from "./pages/industries/SaaSCompaniesSolutions";
import LinkedInLeadBot from "./pages/templates/LinkedInLeadBot";
import AIMeetingNotesAgent from "./pages/templates/AIMeetingNotesAgent";
import WhatsAppNurtureEngine from "./pages/templates/WhatsAppNurtureEngine";
import ApolloLeadExtractor from "./pages/templates/ApolloLeadExtractor";
import ColdEmailSequencer from "./pages/templates/ColdEmailSequencer";
import SmartMeetingScheduler from "./pages/templates/SmartMeetingScheduler";
import LeadQualificationBot from "./pages/templates/LeadQualificationBot";
import ProposalGenerator from "./pages/templates/ProposalGenerator";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomeEnhanced },
      { path: "services", Component: Services },
      { path: "ai-agents", Component: AIAgents },
      { path: "industries", Component: Industries },
      { path: "templates", Component: Templates },
      { path: "about", Component: About },
      { path: "integrations", Component: Integrations },
      { path: "ai-lead-engine", Component: AILeadEngine },
      { path: "smart-crm", Component: SmartCRM },
      { path: "workflow-orchestration", Component: WorkflowOrchestration },
      { path: "revenue-operations", Component: RevenueOperations },
      { path: "ai-communication", Component: AICommunication },
      { path: "analytics-insights", Component: AnalyticsInsights },
      { path: "marketing-automation", Component: MarketingAutomation },
      { path: "financial-automation", Component: FinancialAutomation },
      { path: "custom-ai-agents", Component: CustomAIAgents },
      { path: "industries/agencies", Component: AgenciesSolutions },
      { path: "industries/real-estate", Component: RealEstateSolutions },
      { path: "industries/builders", Component: BuildersSolutions },
      { path: "industries/consultants", Component: ConsultantsSolutions },
      { path: "industries/saas-companies", Component: SaaSCompaniesSolutions },
      { path: "templates/linkedin-lead-bot", Component: LinkedInLeadBot },
      { path: "templates/ai-meeting-notes-agent", Component: AIMeetingNotesAgent },
      { path: "templates/whatsapp-nurture-engine", Component: WhatsAppNurtureEngine },
      { path: "templates/apollo-lead-extractor", Component: ApolloLeadExtractor },
      { path: "templates/cold-email-sequencer", Component: ColdEmailSequencer },
      { path: "templates/smart-meeting-scheduler", Component: SmartMeetingScheduler },
      { path: "templates/lead-qualification-bot", Component: LeadQualificationBot },
      { path: "templates/proposal-generator", Component: ProposalGenerator },
      { path: "*", Component: NotFound },
    ],
  },
]);