/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2025 Vendicated and Vesktop contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { onceReady } from "@equicord/types/webpack";
import { FluxDispatcher } from "@equicord/types/webpack/common";
import { Settings } from "renderer/settings";

import { setBadge } from "../appBadge";

let isInCall = false;
let callStartTime: number | null = null;

export function getCallStartTime(): number | null {
    return callStartTime;
}

onceReady.then(() => {
    const rtcCallback = (params: any) => {
        if (params.context === "default") {
            if (params.state === "RTC_CONNECTED") {
                isInCall = true;
                callStartTime = Date.now();
            } else if (params.state === "RTC_DISCONNECTED") {
                isInCall = false;
                callStartTime = null;
                if (Settings.store.appBadge) setBadge();
                else{
                    VesktopNative.app.setBadgeCount(0);
                    VesktopNative.app.setTrayHasUnreads(false);
                }
            }
        }
    };
    FluxDispatcher.subscribe("RTC_CONNECTION_STATE", rtcCallback);
});
