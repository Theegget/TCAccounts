import original from "./index.js";
import {gatewayEnv} from "./tcser-db.js";
export * from "./index.js";
export default {...original,fetch(request,env,ctx){return original.fetch(request,gatewayEnv(env),ctx);},...(original.scheduled?{scheduled(controller,env,ctx){return original.scheduled(controller,gatewayEnv(env),ctx);}}:{})};
