/*
 * This file is part of the Companion project
 * Copyright (c) 2018 Bitfocus AS
 * Authors: William Viker <william@bitfocus.io>, Håkon Nessjøen <haakon@bitfocus.io>
 *
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for companion along with
 * this program.
 */
import { EventEmitter } from 'events';
export class InternalPage extends EventEmitter {
    // #logger = LogController.createLogger('Internal/Page')
    #pageStore;
    constructor(_internalUtils, pageStore) {
        super();
        this.#pageStore = pageStore;
        this.#pageStore.on('pageDataChanged', this.#nameChange.bind(this));
        this.#pageStore.on('pagecount', () => this.emit('regenerateVariables'));
    }
    #nameChange(page, pageData) {
        this.emit('setVariables', {
            [`page_number_${page}_name`]: pageData?.name,
        });
    }
    getVariableDefinitions() {
        const variables = [];
        for (let i = 1; i <= this.#pageStore.getPageCount(); i++) {
            variables.push({
                name: `page_number_${i}_name`,
                label: `Page ${i} name`,
            });
        }
        return variables;
    }
    updateVariables() {
        const variables = {};
        for (let i = 1; i <= this.#pageStore.getPageCount(); i++) {
            variables[`page_number_${i}_name`] = this.#pageStore.getPageName(i);
        }
        this.emit('setVariables', variables);
    }
    visitReferences(_visitor, _actions, _feedbacks) {
        // Nothing to do
    }
}
//# sourceMappingURL=Page.js.map