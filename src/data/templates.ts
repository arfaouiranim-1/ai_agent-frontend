import { WorkflowTemplate } from "@/types/workflow";

export const workflowTemplates: WorkflowTemplate[] = [
  {
    id: "welcome-bot",
    name: "Welcome Bot",
    description:
      "A simple greeting bot that asks for the user's name and welcomes them.",
    icon: "👋",
    nodes: [
      {
        id: "start-1",
        type: "start",
        position: { x: 250, y: 50 },
        data: { type: "start", label: "Start" },
      },
      {
        id: "message-1",
        type: "message",
        position: { x: 250, y: 150 },
        data: {
          type: "message",
          label: "Greeting",
          message: "Hello! Welcome to our service. 👋",
        },
      },
      {
        id: "input-1",
        type: "userInput",
        position: { x: 250, y: 270 },
        data: {
          type: "userInput",
          label: "Ask Name",
          variableName: "userName",
          inputType: "text",
          placeholder: "Enter your name...",
        },
      },
      {
        id: "message-2",
        type: "message",
        position: { x: 250, y: 390 },
        data: {
          type: "message",
          label: "Welcome",
          message: "Nice to meet you! How can I help you today?",
        },
      },
      {
        id: "end-1",
        type: "end",
        position: { x: 250, y: 510 },
        data: {
          type: "end",
          label: "End",
          endMessage: "Thank you for chatting!",
        },
      },
    ],
    edges: [
      { id: "e1-2", source: "start-1", target: "message-1" },
      { id: "e2-3", source: "message-1", target: "input-1" },
      { id: "e3-4", source: "input-1", target: "message-2" },
      { id: "e4-5", source: "message-2", target: "end-1" },
    ],
  },
  {
    id: "faq-bot",
    name: "FAQ Bot",
    description:
      "A bot that handles frequently asked questions with conditional responses.",
    icon: "❓",
    nodes: [
      {
        id: "start-1",
        type: "start",
        position: { x: 300, y: 50 },
        data: { type: "start", label: "Start" },
      },
      {
        id: "message-1",
        type: "message",
        position: { x: 300, y: 150 },
        data: {
          type: "message",
          label: "Welcome",
          message: "Hi! What would you like to know about?",
        },
      },
      {
        id: "input-1",
        type: "userInput",
        position: { x: 300, y: 270 },
        data: {
          type: "userInput",
          label: "Topic",
          variableName: "topic",
          inputType: "choice",
          choices: ["Pricing", "Features", "Support"],
        },
      },
      {
        id: "condition-1",
        type: "condition",
        position: { x: 300, y: 390 },
        data: {
          type: "condition",
          label: "Check Topic",
          variable: "topic",
          operator: "equals",
          value: "Pricing",
        },
      },
      {
        id: "message-2",
        type: "message",
        position: { x: 100, y: 510 },
        data: {
          type: "message",
          label: "Pricing Info",
          message:
            "Our plans start at $9/month. Visit our pricing page for details!",
        },
      },
      {
        id: "message-3",
        type: "message",
        position: { x: 500, y: 510 },
        data: {
          type: "message",
          label: "Other Info",
          message:
            "Please visit our website for more information on that topic.",
        },
      },
      {
        id: "end-1",
        type: "end",
        position: { x: 300, y: 630 },
        data: {
          type: "end",
          label: "End",
          endMessage: "Thanks for your question!",
        },
      },
    ],
    edges: [
      { id: "e1-2", source: "start-1", target: "message-1" },
      { id: "e2-3", source: "message-1", target: "input-1" },
      { id: "e3-4", source: "input-1", target: "condition-1" },
      {
        id: "e4-5",
        source: "condition-1",
        target: "message-2",
        sourceHandle: "yes",
      },
      {
        id: "e4-6",
        source: "condition-1",
        target: "message-3",
        sourceHandle: "no",
      },
      { id: "e5-7", source: "message-2", target: "end-1" },
      { id: "e6-7", source: "message-3", target: "end-1" },
    ],
  },
  {
    id: "lead-capture",
    name: "Lead Capture",
    description:
      "Collect visitor information like name, email, and phone number.",
    icon: "📋",
    nodes: [
      {
        id: "start-1",
        type: "start",
        position: { x: 250, y: 50 },
        data: { type: "start", label: "Start" },
      },
      {
        id: "message-1",
        type: "message",
        position: { x: 250, y: 150 },
        data: {
          type: "message",
          label: "Intro",
          message:
            "Hi there! I'd love to learn more about you. Can I ask a few questions?",
        },
      },
      {
        id: "input-1",
        type: "userInput",
        position: { x: 250, y: 270 },
        data: {
          type: "userInput",
          label: "Get Name",
          variableName: "name",
          inputType: "text",
          placeholder: "Your name...",
        },
      },
      {
        id: "input-2",
        type: "userInput",
        position: { x: 250, y: 390 },
        data: {
          type: "userInput",
          label: "Get Email",
          variableName: "email",
          inputType: "email",
          placeholder: "your@email.com",
        },
      },
      {
        id: "input-3",
        type: "userInput",
        position: { x: 250, y: 510 },
        data: {
          type: "userInput",
          label: "Get Phone",
          variableName: "phone",
          inputType: "phone",
          placeholder: "+1 (555) 000-0000",
        },
      },
      {
        id: "message-2",
        type: "message",
        position: { x: 250, y: 630 },
        data: {
          type: "message",
          label: "Thanks",
          message: "Perfect! We've got your info and will be in touch soon. 🎉",
        },
      },
      {
        id: "end-1",
        type: "end",
        position: { x: 250, y: 750 },
        data: { type: "end", label: "End", endMessage: "Talk to you soon!" },
      },
    ],
    edges: [
      { id: "e1-2", source: "start-1", target: "message-1" },
      { id: "e2-3", source: "message-1", target: "input-1" },
      { id: "e3-4", source: "input-1", target: "input-2" },
      { id: "e4-5", source: "input-2", target: "input-3" },
      { id: "e5-6", source: "input-3", target: "message-2" },
      { id: "e6-7", source: "message-2", target: "end-1" },
    ],
  },
];

export const getEmptyWorkflow = (): { nodes: any[]; edges: any[] } => ({
  nodes: [
    {
      id: "start-1",
      type: "start",
      position: { x: 400, y: 80 },
      data: { type: "start", label: "Start" },
    },
    {
      id: "end-1",
      type: "end",
    position: { x: 400, y: 280 },
      data: { type: "end", label: "End" },
    },
  ],
  edges: [],
});
