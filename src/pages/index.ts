import NotFound from "./NotFound";
import BuilderPage  from "./BuilderPage";
import SettingsPage  from "./SettingsPage";
import WorkflowsPage from "./WorkflowsPage";
import TemplatesPage  from "./TemplatesPage";
import LogIn from "./LogIn";
import Register from "./Register";

export const CommonPages={
    NotFound
}

export const AuthorizedPages={
    WorkflowsPage,
    BuilderPage,
    TemplatesPage,
    SettingsPage
}

export const UnauthorizedPages={
LogIn,
Register
}