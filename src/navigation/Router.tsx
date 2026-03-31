import { useRoutes } from "react-router-dom";
import { AuthorizedPaths, UnauthorizedPaths } from "./paths";
import { AuthorizedPages, UnauthorizedPages } from "@/pages";

export default function Router() {
    return useRoutes([
        {
            path: UnauthorizedPaths.loginPage,
            element: (
                <UnauthorizedPages.LogIn />
            ),
        },
        {
            path: UnauthorizedPaths.registerPage,
            element: (
                <UnauthorizedPages.Register />
            ),
        },
        {
            path: AuthorizedPaths.workflowsPage,
            element: (
                <AuthorizedPages.WorkflowsPage />
            ),
        },
   {
            path: AuthorizedPaths.graphBuilderPage,
            element: (
                <AuthorizedPages.BuilderPage />
            ),
        },
    {
            path: AuthorizedPaths.templatesPage,
            element: (
                <AuthorizedPages.TemplatesPage />
            ),
        },
        {
            path: AuthorizedPaths.settingsPage,
            element: (
                <AuthorizedPages.SettingsPage />
            ),
        },
    ])
}