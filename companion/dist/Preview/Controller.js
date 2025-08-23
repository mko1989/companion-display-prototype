import { PreviewExpressionStream } from './ExpressionStream.js';
import { PreviewGraphics } from './Graphics.js';
import { router } from '../UI/TRPC.js';
export class PreviewController {
    #graphics;
    #expressionStream;
    constructor(graphicsController, pageStore, controlsController, controlEvents) {
        this.#graphics = new PreviewGraphics(graphicsController, pageStore, controlsController, controlEvents);
        this.#expressionStream = new PreviewExpressionStream(controlsController);
    }
    createTrpcRouter() {
        return router({
            graphics: this.#graphics.createTrpcRouter(),
            expressionStream: this.#expressionStream.createTrpcRouter(),
        });
    }
    onControlIdsLocationChanged(controlIds) {
        this.#graphics.onControlIdsLocationChanged(controlIds);
    }
    onVariablesChanged(allChangedSet, fromControlId) {
        this.#graphics.onVariablesChanged(allChangedSet, fromControlId);
        this.#expressionStream.onVariablesChanged(allChangedSet, fromControlId);
    }
}
//# sourceMappingURL=Controller.js.map