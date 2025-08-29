import {
    IAppAccessors,
    ILogger,
} from "@rocket.chat/apps-engine/definition/accessors";
import { App } from "@rocket.chat/apps-engine/definition/App";
import { IAppInfo } from "@rocket.chat/apps-engine/definition/metadata";
import { IConfigurationExtend } from "@rocket.chat/apps-engine/definition/accessors";
import { ApiEndpoint } from "@rocket.chat/apps-engine/definition/api/ApiEndpoint";
import { IApiRequest } from "@rocket.chat/apps-engine/definition/api/IRequest";
import { IApiResponse } from "@rocket.chat/apps-engine/definition/api/IResponse";
import {
    ApiSecurity,
    ApiVisibility,
} from "@rocket.chat/apps-engine/definition/api";

export class TestingCalendarApp extends App {
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
    }

    public async extendConfiguration(
        configuration: IConfigurationExtend
    ): Promise<void> {
        // Register the API endpoint to serve our calendar UI.
        configuration.api.provideApi({
            visibility: ApiVisibility.PUBLIC,
            security: ApiSecurity.UNSECURE,
            endpoints: [new NTrafficEndpoint(this)],
        });
    }
}

class NTrafficEndpoint extends ApiEndpoint {
    public path = "init";

    public async get(request: IApiRequest): Promise<IApiResponse> {
        const htmlContent = `
           <!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
    }
    iframe {
      width: 100%;
      height: 100vh; 
      border: none;
    }
  </style>
</head>
<body>
  <iframe src="https://2nchat.github.io/N-Traffic-Map/"></iframe>
</body>
</html>

`;
        return this.success({
            headers: {
                "Content-Type": "text/html",
            },
            content: htmlContent,
        });
    }
}
