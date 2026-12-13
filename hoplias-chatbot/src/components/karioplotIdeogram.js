import React, { useEffect, useRef, useState } from 'react';
import * as mpld3 from 'mpld3';
import { isDarkTheme } from '../helpers/Utils';

// const plot = {
//     "width": 750.0,
//     "height": 500.0,
//     "axes": [
//         {
//             "bbox": [
//                 0.125,
//                 0.10999999999999999,
//                 0.775,
//                 0.77
//             ],
//             "xlim": [
//                 -0.00700000000000002,
//                 2.3470000000000004
//             ],
//             "ylim": [
//                 0.042427207637231484,
//                 0.8690286396181386
//             ],
//             "xdomain": [
//                 -0.00700000000000002,
//                 2.3470000000000004
//             ],
//             "ydomain": [
//                 0.042427207637231484,
//                 0.8690286396181386
//             ],
//             "xscale": "linear",
//             "yscale": "linear",
//             "axes": [
//                 {
//                     "position": "bottom",
//                     "nticks": 7,
//                     "tickvalues": null,
//                     "tickformat_formatter": "",
//                     "tickformat": null,
//                     "scale": "linear",
//                     "fontsize": 10.0,
//                     "grid": {
//                         "gridOn": false
//                     },
//                     "visible": true
//                 },
//                 {
//                     "position": "left",
//                     "nticks": 10,
//                     "tickvalues": null,
//                     "tickformat_formatter": "",
//                     "tickformat": null,
//                     "scale": "linear",
//                     "fontsize": 10.0,
//                     "grid": {
//                         "gridOn": false
//                     },
//                     "visible": true
//                 }
//             ],
//             "axesbg": "#FFFFFF",
//             "axesbgalpha": null,
//             "zoomable": true,
//             "id": "el757408132560485481440",
//             "lines": [
//                 {
//                     "data": "data01",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486048400",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data01",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486049072",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data02",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486383872",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data02",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486384544",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data03",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486390640",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data03",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486391312",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data04",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486397408",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data04",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560486398080",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data05",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447442128",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data05",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447442800",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data06",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447447792",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data06",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447448464",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data07",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447453600",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data07",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447454272",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data08",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447672512",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data08",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447673184",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data09",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447678320",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data09",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447678992",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data10",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447684128",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data10",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447897856",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data11",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447905056",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data11",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447905728",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data12",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447910912",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data12",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560447911584",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data13",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560448162544",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data13",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560448163216",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data14",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560448168400",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data14",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560448169072",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data15",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560448174208",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data15",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560448174880",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data16",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446246864",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data16",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446247584",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data17",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446252720",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data17",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446253392",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data18",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446258528",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data18",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446488640",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data19",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446495696",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data19",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446496368",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data20",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446501504",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data20",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446502176",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data21",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446736752",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data21",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446737424",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data22",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446742560",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 },
//                 {
//                     "data": "data22",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "id": "el757408132560446743232",
//                     "color": "#000000",
//                     "linewidth": 1.5,
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "zorder": 2,
//                     "drawstyle": "default"
//                 }
//             ],
//             "paths": [
//                 {
//                     "data": "data23",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560485737392",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data23",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560485743776",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data23",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486043360",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#0000FF",
//                     "edgecolor": "#0000FF",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data23",
//                     "xindex": 0,
//                     "yindex": 4,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486043792",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#000000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data23",
//                     "xindex": 0,
//                     "yindex": 5,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486044272",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFC0CB",
//                     "edgecolor": "#FFC0CB",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data23",
//                     "xindex": 0,
//                     "yindex": 6,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486044752",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFA500",
//                     "edgecolor": "#FFA500",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data23",
//                     "xindex": 0,
//                     "yindex": 7,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486045232",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data24",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560496917136",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data25",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486045424",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data26",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486046672",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data27",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486046720",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data28",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486049840",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data28",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486050560",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data28",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486051040",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#0000FF",
//                     "edgecolor": "#0000FF",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data28",
//                     "xindex": 0,
//                     "yindex": 4,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486051520",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#000000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data28",
//                     "xindex": 0,
//                     "yindex": 5,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486052000",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFC0CB",
//                     "edgecolor": "#FFC0CB",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data28",
//                     "xindex": 0,
//                     "yindex": 6,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486052480",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFA500",
//                     "edgecolor": "#FFA500",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data28",
//                     "xindex": 0,
//                     "yindex": 7,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486052960",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data29",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486049792",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data25",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486053152",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data30",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486054400",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data31",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486054448",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data32",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486385312",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data32",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486386032",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data32",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486386512",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#0000FF",
//                     "edgecolor": "#0000FF",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data32",
//                     "xindex": 0,
//                     "yindex": 4,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486386992",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#000000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data32",
//                     "xindex": 0,
//                     "yindex": 5,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486387472",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data33",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486385264",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data34",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486387664",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data35",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486388912",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data36",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486388960",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data37",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486392080",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data37",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486392800",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#008000",
//                     "edgecolor": "#008000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data37",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486393280",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data37",
//                     "xindex": 0,
//                     "yindex": 4,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486393760",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#008080",
//                     "edgecolor": "#008080",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data37",
//                     "xindex": 0,
//                     "yindex": 5,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486394240",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data38",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486392032",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data34",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486394432",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data39",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486395680",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data40",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486395728",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data41",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486398848",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data41",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486399568",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data41",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560486399760",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data42",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560486398800",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447439152",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data44",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447440400",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data45",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447440448",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data46",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447443424",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data46",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447444144",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data46",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447444624",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data47",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447443376",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 2,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447444816",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data48",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447446064",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data49",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447446112",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data50",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447449232",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data50",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447449952",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data50",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447450432",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data51",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447449184",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 3,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447450624",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data52",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447451872",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data53",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447451920",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data54",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447455040",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data54",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447668816",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data54",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447669296",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data55",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447454992",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 4,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447669488",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data56",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447670736",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data57",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447670784",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data58",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447673952",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data58",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447674672",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data58",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447675152",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data59",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447673904",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 5,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447675344",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data60",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447676592",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data61",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447676640",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data62",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447679760",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data62",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447680480",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data62",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447680960",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data63",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447679712",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 6,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447681152",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data64",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447682400",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data65",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447682448",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data66",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447898624",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data66",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447899344",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data66",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447899872",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#800080",
//                     "edgecolor": "#800080",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data66",
//                     "xindex": 0,
//                     "yindex": 4,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447900400",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#000000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data66",
//                     "xindex": 0,
//                     "yindex": 5,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447900880",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFC0CB",
//                     "edgecolor": "#FFC0CB",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data66",
//                     "xindex": 0,
//                     "yindex": 6,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447901408",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#D3D3D3",
//                     "edgecolor": "#D3D3D3",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data66",
//                     "xindex": 0,
//                     "yindex": 7,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447901888",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data67",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447898576",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 7,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447902080",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data68",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447903328",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data69",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447903376",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data70",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447906496",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data70",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447907264",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data70",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447907744",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data71",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447906448",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 8,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447907936",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data72",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447909184",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data73",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447909232",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data74",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447912352",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data74",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447913072",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data74",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560447913552",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data75",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447912304",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 9,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560447913888",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data76",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448160816",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data77",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448160864",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data78",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560448163984",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data78",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560448164704",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data78",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560448165232",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data79",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448163936",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 10,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448165424",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data80",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448166672",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data81",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448166720",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data82",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560448169840",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data82",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560448170560",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data82",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560448171040",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data83",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448169792",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 11,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448171232",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data84",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448172480",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data85",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448172528",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data86",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560448175648",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data86",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446243120",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data86",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446243600",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data87",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560448175600",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 12,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446243792",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data88",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446245040",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data89",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446245088",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data90",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446248352",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data90",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446249072",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data90",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446249552",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data91",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446248304",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 13,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446249744",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data92",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446250992",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data93",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446251040",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data94",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446254160",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data94",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446254880",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data94",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446255360",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data95",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446254112",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 14,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446255552",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data96",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446256800",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data97",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446256848",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data98",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446489408",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data98",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446490128",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data98",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446490608",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#0000FF",
//                     "edgecolor": "#0000FF",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data98",
//                     "xindex": 0,
//                     "yindex": 4,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446491088",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#000000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data98",
//                     "xindex": 0,
//                     "yindex": 5,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446491568",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFC0CB",
//                     "edgecolor": "#FFC0CB",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data98",
//                     "xindex": 0,
//                     "yindex": 6,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446492048",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#9932CC",
//                     "edgecolor": "#9932CC",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data98",
//                     "xindex": 0,
//                     "yindex": 7,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446492528",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data99",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446489360",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 15,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446492720",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data100",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446493968",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data101",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446494016",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data102",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446497136",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data102",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446497856",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data102",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446498336",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data103",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446497088",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 16,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446498528",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data104",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446499776",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data105",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446499824",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data106",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446502944",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data106",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446503664",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data106",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446504144",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data107",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446502896",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 17,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446504336",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data108",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446735024",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data109",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446735072",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data110",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446738192",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data110",
//                     "xindex": 0,
//                     "yindex": 2,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446738912",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data110",
//                     "xindex": 0,
//                     "yindex": 3,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "L",
//                         "L",
//                         "L",
//                         "Z"
//                     ],
//                     "id": "el757408132560446739392",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#C8C8C8",
//                     "edgecolor": "#C8C8C8",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data111",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446738144",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data43",
//                     "xindex": 18,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446739584",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FFFFFF",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data112",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446740832",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 },
//                 {
//                     "data": "data113",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "coordinates": "data",
//                     "pathcodes": [
//                         "M",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "L",
//                         "C",
//                         "C",
//                         "C",
//                         "C",
//                         "Z"
//                     ],
//                     "id": "el757408132560446740880",
//                     "dasharray": "none",
//                     "alpha": 1,
//                     "facecolor": "#FF0000",
//                     "edgecolor": "#000000",
//                     "edgewidth": 1.0,
//                     "zorder": 1
//                 }
//             ],
//             "markers": [],
//             "texts": [
//                 {
//                     "text": "1",
//                     "position": [
//                         0.12000000000000001,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560486047920"
//                 },
//                 {
//                     "text": "2",
//                     "position": [
//                         0.22000000000000003,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560486055648"
//                 },
//                 {
//                     "text": "3",
//                     "position": [
//                         0.32000000000000006,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560486390160"
//                 },
//                 {
//                     "text": "4",
//                     "position": [
//                         0.42000000000000004,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560486396928"
//                 },
//                 {
//                     "text": "5",
//                     "position": [
//                         0.52,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560485732688"
//                 },
//                 {
//                     "text": "6",
//                     "position": [
//                         0.6200000000000001,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560447447312"
//                 },
//                 {
//                     "text": "7",
//                     "position": [
//                         0.7200000000000001,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560447453120"
//                 },
//                 {
//                     "text": "8",
//                     "position": [
//                         0.8200000000000001,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560447671984"
//                 },
//                 {
//                     "text": "9",
//                     "position": [
//                         0.92,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560447677840"
//                 },
//                 {
//                     "text": "10",
//                     "position": [
//                         1.02,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560447683648"
//                 },
//                 {
//                     "text": "11",
//                     "position": [
//                         1.12,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560447904576"
//                 },
//                 {
//                     "text": "12",
//                     "position": [
//                         1.2200000000000002,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560447910432"
//                 },
//                 {
//                     "text": "13",
//                     "position": [
//                         1.32,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560448162064"
//                 },
//                 {
//                     "text": "14",
//                     "position": [
//                         1.4200000000000002,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560448167920"
//                 },
//                 {
//                     "text": "15",
//                     "position": [
//                         1.52,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560448173728"
//                 },
//                 {
//                     "text": "16",
//                     "position": [
//                         1.62,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560446246288"
//                 },
//                 {
//                     "text": "17",
//                     "position": [
//                         1.7200000000000002,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560446252240"
//                 },
//                 {
//                     "text": "18",
//                     "position": [
//                         1.82,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560446258048"
//                 },
//                 {
//                     "text": "19",
//                     "position": [
//                         1.9200000000000002,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560446495216"
//                 },
//                 {
//                     "text": "20",
//                     "position": [
//                         2.02,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560446501024"
//                 },
//                 {
//                     "text": "21",
//                     "position": [
//                         2.12,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560446736272"
//                 },
//                 {
//                     "text": "22",
//                     "position": [
//                         2.22,
//                         0.03
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560446742080"
//                 },
//                 {
//                     "text": "Ideogram",
//                     "position": [
//                         0.5,
//                         1.0216450216450217
//                     ],
//                     "coordinates": "axes",
//                     "h_anchor": "middle",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 12.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el757408132560485739024"
//                 }
//             ],
//             "collections": [],
//             "images": [],
//             "sharex": [],
//             "sharey": []
//         }
//     ],
//     "data": {
//         "data01": [
//             [
//                 0.1,
//                 0.8,
//                 0.14
//             ],
//             [
//                 0.1,
//                 0.1,
//                 0.14
//             ]
//         ],
//         "data02": [
//             [
//                 0.2,
//                 0.5384248210023866,
//                 0.24000000000000002
//             ],
//             [
//                 0.2,
//                 0.1,
//                 0.24000000000000002
//             ]
//         ],
//         "data03": [
//             [
//                 0.30000000000000004,
//                 0.81145584725537,
//                 0.34
//             ],
//             [
//                 0.30000000000000004,
//                 0.1,
//                 0.34
//             ]
//         ],
//         "data04": [
//             [
//                 0.4,
//                 0.6973216653407585,
//                 0.44
//             ],
//             [
//                 0.4,
//                 0.1,
//                 0.44
//             ]
//         ],
//         "data05": [
//             [
//                 0.5,
//                 0.7045346062052507,
//                 0.54
//             ],
//             [
//                 0.5,
//                 0.1,
//                 0.54
//             ]
//         ],
//         "data06": [
//             [
//                 0.6000000000000001,
//                 0.7053831874834262,
//                 0.6400000000000001
//             ],
//             [
//                 0.6000000000000001,
//                 0.1,
//                 0.6400000000000001
//             ]
//         ],
//         "data07": [
//             [
//                 0.7000000000000001,
//                 0.7333863696632194,
//                 0.7400000000000001
//             ],
//             [
//                 0.7000000000000001,
//                 0.1,
//                 0.7400000000000001
//             ]
//         ],
//         "data08": [
//             [
//                 0.8,
//                 0.5566693184831609,
//                 0.8400000000000001
//             ],
//             [
//                 0.8,
//                 0.1,
//                 0.8400000000000001
//             ]
//         ],
//         "data09": [
//             [
//                 0.9,
//                 0.7085653672765845,
//                 0.9400000000000001
//             ],
//             [
//                 0.9,
//                 0.1,
//                 0.9400000000000001
//             ]
//         ],
//         "data10": [
//             [
//                 1.0,
//                 0.6623176876160171,
//                 1.04
//             ],
//             [
//                 1.0,
//                 0.1,
//                 1.04
//             ]
//         ],
//         "data11": [
//             [
//                 1.1,
//                 0.5984619464333069,
//                 1.1400000000000001
//             ],
//             [
//                 1.1,
//                 0.1,
//                 1.1400000000000001
//             ]
//         ],
//         "data12": [
//             [
//                 1.2000000000000002,
//                 0.6478918058870327,
//                 1.2400000000000002
//             ],
//             [
//                 1.2000000000000002,
//                 0.1,
//                 1.2400000000000002
//             ]
//         ],
//         "data13": [
//             [
//                 1.3,
//                 0.7176876160169717,
//                 1.34
//             ],
//             [
//                 1.3,
//                 0.1,
//                 1.34
//             ]
//         ],
//         "data14": [
//             [
//                 1.4000000000000001,
//                 0.649164677804296,
//                 1.4400000000000002
//             ],
//             [
//                 1.4000000000000001,
//                 0.1,
//                 1.4400000000000002
//             ]
//         ],
//         "data15": [
//             [
//                 1.5,
//                 0.6466189339697693,
//                 1.54
//             ],
//             [
//                 1.5,
//                 0.1,
//                 1.54
//             ]
//         ],
//         "data16": [
//             [
//                 1.6,
//                 0.6992309732166535,
//                 1.6400000000000001
//             ],
//             [
//                 1.6,
//                 0.1,
//                 1.6400000000000001
//             ]
//         ],
//         "data17": [
//             [
//                 1.7000000000000002,
//                 0.6744099708300186,
//                 1.7400000000000002
//             ],
//             [
//                 1.7000000000000002,
//                 0.1,
//                 1.7400000000000002
//             ]
//         ],
//         "data18": [
//             [
//                 1.8,
//                 0.6559533280297004,
//                 1.84
//             ],
//             [
//                 1.8,
//                 0.1,
//                 1.84
//             ]
//         ],
//         "data19": [
//             [
//                 1.9000000000000001,
//                 0.5403341288782817,
//                 1.9400000000000002
//             ],
//             [
//                 1.9000000000000001,
//                 0.1,
//                 1.9400000000000002
//             ]
//         ],
//         "data20": [
//             [
//                 2.0,
//                 0.5503049588968444,
//                 2.04
//             ],
//             [
//                 2.0,
//                 0.1,
//                 2.04
//             ]
//         ],
//         "data21": [
//             [
//                 2.1,
//                 0.6608326703792098,
//                 2.14
//             ],
//             [
//                 2.1,
//                 0.1,
//                 2.14
//             ]
//         ],
//         "data22": [
//             [
//                 2.2,
//                 0.6147971360381862,
//                 2.24
//             ],
//             [
//                 2.2,
//                 0.1,
//                 2.24
//             ]
//         ],
//         "data23": [
//             [
//                 0.1,
//                 0.8,
//                 0.6143728453990984,
//                 0.5958101299390083,
//                 0.5772474144789181,
//                 0.5401219835587379,
//                 0.5029965526385576,
//                 0.39162025987801663
//             ],
//             [
//                 0.14,
//                 0.8,
//                 0.6143728453990984,
//                 0.5958101299390083,
//                 0.5772474144789181,
//                 0.5401219835587379,
//                 0.5029965526385576,
//                 0.39162025987801663
//             ],
//             [
//                 0.14,
//                 0.6143728453990984,
//                 0.5958101299390083,
//                 0.5772474144789181,
//                 0.5401219835587379,
//                 0.5029965526385576,
//                 0.39162025987801663,
//                 0.1000000000000002
//             ],
//             [
//                 0.1,
//                 0.6143728453990984,
//                 0.5958101299390083,
//                 0.5772474144789181,
//                 0.5401219835587379,
//                 0.5029965526385576,
//                 0.39162025987801663,
//                 0.1000000000000002
//             ]
//         ],
//         "data24": [
//             [
//                 0.14,
//                 0.8
//             ],
//             [
//                 0.14,
//                 0.8053022954698261
//             ],
//             [
//                 0.13789142470629967,
//                 0.8103928465411623
//             ],
//             [
//                 0.13414213562373095,
//                 0.814142135623731
//             ],
//             [
//                 0.13039284654116226,
//                 0.8178914247062997
//             ],
//             [
//                 0.12530229546982607,
//                 0.8200000000000001
//             ],
//             [
//                 0.12000000000000001,
//                 0.8200000000000001
//             ],
//             [
//                 0.11469770453017396,
//                 0.8200000000000001
//             ],
//             [
//                 0.10960715345883777,
//                 0.8178914247062997
//             ],
//             [
//                 0.10585786437626905,
//                 0.814142135623731
//             ],
//             [
//                 0.10210857529370035,
//                 0.8103928465411623
//             ],
//             [
//                 0.1,
//                 0.8053022954698261
//             ],
//             [
//                 0.1,
//                 0.8
//             ],
//             [
//                 0.10001,
//                 0.8
//             ],
//             [
//                 0.10001,
//                 0.8052996443220912
//             ],
//             [
//                 0.1021175210060535,
//                 0.8103876501178917
//             ],
//             [
//                 0.10586493544408092,
//                 0.8141350645559191
//             ],
//             [
//                 0.10961234988210836,
//                 0.8178824789939465
//             ],
//             [
//                 0.11470035567790887,
//                 0.81999
//             ],
//             [
//                 0.12000000000000001,
//                 0.81999
//             ],
//             [
//                 0.12529964432209115,
//                 0.81999
//             ],
//             [
//                 0.13038765011789166,
//                 0.8178824789939465
//             ],
//             [
//                 0.1341350645559191,
//                 0.8141350645559191
//             ],
//             [
//                 0.1378824789939465,
//                 0.8103876501178917
//             ],
//             [
//                 0.13999,
//                 0.8052996443220912
//             ],
//             [
//                 0.13999,
//                 0.8
//             ]
//         ],
//         "data25": [
//             [
//                 0.1,
//                 0.1,
//                 0.2
//             ],
//             [
//                 0.1,
//                 0.09469770453017395,
//                 0.2
//             ],
//             [
//                 0.10210857529370035,
//                 0.08960715345883777,
//                 0.20210857529370035
//             ],
//             [
//                 0.10585786437626905,
//                 0.08585786437626905,
//                 0.20585786437626907
//             ],
//             [
//                 0.10960715345883776,
//                 0.08210857529370034,
//                 0.2096071534588378
//             ],
//             [
//                 0.11469770453017396,
//                 0.08,
//                 0.21469770453017398
//             ],
//             [
//                 0.12000000000000001,
//                 0.08,
//                 0.22000000000000003
//             ],
//             [
//                 0.12530229546982605,
//                 0.08,
//                 0.22530229546982608
//             ],
//             [
//                 0.13039284654116223,
//                 0.08210857529370033,
//                 0.23039284654116227
//             ],
//             [
//                 0.13414213562373095,
//                 0.08585786437626905,
//                 0.23414213562373098
//             ],
//             [
//                 0.13789142470629967,
//                 0.08960715345883775,
//                 0.2378914247062997
//             ],
//             [
//                 0.14,
//                 0.09469770453017395,
//                 0.24000000000000002
//             ],
//             [
//                 0.14,
//                 0.1,
//                 0.24000000000000005
//             ],
//             [
//                 0.13999,
//                 0.1,
//                 0.23999000000000004
//             ],
//             [
//                 0.13999,
//                 0.09470035567790887,
//                 0.23999000000000004
//             ],
//             [
//                 0.1378824789939465,
//                 0.08961234988210834,
//                 0.23788247899394654
//             ],
//             [
//                 0.1341350645559191,
//                 0.08586493544408091,
//                 0.23413506455591912
//             ],
//             [
//                 0.13038765011789166,
//                 0.08211752100605349,
//                 0.2303876501178917
//             ],
//             [
//                 0.12529964432209115,
//                 0.08001,
//                 0.22529964432209115
//             ],
//             [
//                 0.12000000000000001,
//                 0.08001,
//                 0.22000000000000003
//             ],
//             [
//                 0.11470035567790887,
//                 0.08001,
//                 0.21470035567790888
//             ],
//             [
//                 0.10961234988210834,
//                 0.08211752100605349,
//                 0.20961234988210836
//             ],
//             [
//                 0.10586493544408092,
//                 0.08586493544408091,
//                 0.20586493544408094
//             ],
//             [
//                 0.1021175210060535,
//                 0.08961234988210835,
//                 0.2021175210060535
//             ],
//             [
//                 0.10001,
//                 0.09470035567790887,
//                 0.20001000000000002
//             ],
//             [
//                 0.10001,
//                 0.1,
//                 0.20001000000000002
//             ]
//         ],
//         "data26": [
//             [
//                 0.1,
//                 0.62
//             ],
//             [
//                 0.1,
//                 0.6146977045301739
//             ],
//             [
//                 0.10210857529370035,
//                 0.6096071534588378
//             ],
//             [
//                 0.10585786437626905,
//                 0.6058578643762691
//             ],
//             [
//                 0.10960715345883776,
//                 0.6021085752937003
//             ],
//             [
//                 0.11469770453017396,
//                 0.6
//             ],
//             [
//                 0.12000000000000001,
//                 0.6
//             ],
//             [
//                 0.12530229546982605,
//                 0.6
//             ],
//             [
//                 0.13039284654116223,
//                 0.6021085752937003
//             ],
//             [
//                 0.13414213562373095,
//                 0.6058578643762691
//             ],
//             [
//                 0.13789142470629967,
//                 0.6096071534588378
//             ],
//             [
//                 0.14,
//                 0.6146977045301739
//             ],
//             [
//                 0.14,
//                 0.62
//             ],
//             [
//                 0.13,
//                 0.62
//             ],
//             [
//                 0.13,
//                 0.617348852265087
//             ],
//             [
//                 0.12894571235314983,
//                 0.6148035767294189
//             ],
//             [
//                 0.12707106781186547,
//                 0.6129289321881345
//             ],
//             [
//                 0.12519642327058114,
//                 0.6110542876468502
//             ],
//             [
//                 0.12265114773491304,
//                 0.61
//             ],
//             [
//                 0.12000000000000001,
//                 0.61
//             ],
//             [
//                 0.11734885226508698,
//                 0.61
//             ],
//             [
//                 0.11480357672941889,
//                 0.6110542876468502
//             ],
//             [
//                 0.11292893218813453,
//                 0.6129289321881345
//             ],
//             [
//                 0.11105428764685017,
//                 0.6148035767294189
//             ],
//             [
//                 0.11,
//                 0.617348852265087
//             ],
//             [
//                 0.11,
//                 0.62
//             ]
//         ],
//         "data27": [
//             [
//                 0.14,
//                 0.62
//             ],
//             [
//                 0.14,
//                 0.6253022954698261
//             ],
//             [
//                 0.13789142470629967,
//                 0.6303928465411622
//             ],
//             [
//                 0.13414213562373095,
//                 0.6341421356237309
//             ],
//             [
//                 0.13039284654116226,
//                 0.6378914247062997
//             ],
//             [
//                 0.12530229546982607,
//                 0.64
//             ],
//             [
//                 0.12000000000000001,
//                 0.64
//             ],
//             [
//                 0.11469770453017396,
//                 0.64
//             ],
//             [
//                 0.10960715345883777,
//                 0.6378914247062997
//             ],
//             [
//                 0.10585786437626905,
//                 0.6341421356237309
//             ],
//             [
//                 0.10210857529370035,
//                 0.6303928465411622
//             ],
//             [
//                 0.1,
//                 0.6253022954698261
//             ],
//             [
//                 0.1,
//                 0.62
//             ],
//             [
//                 0.11,
//                 0.62
//             ],
//             [
//                 0.11,
//                 0.622651147734913
//             ],
//             [
//                 0.11105428764685017,
//                 0.6251964232705811
//             ],
//             [
//                 0.11292893218813453,
//                 0.6270710678118655
//             ],
//             [
//                 0.11480357672941889,
//                 0.6289457123531498
//             ],
//             [
//                 0.11734885226508698,
//                 0.63
//             ],
//             [
//                 0.12000000000000001,
//                 0.63
//             ],
//             [
//                 0.12265114773491304,
//                 0.63
//             ],
//             [
//                 0.12519642327058114,
//                 0.6289457123531498
//             ],
//             [
//                 0.1270710678118655,
//                 0.6270710678118655
//             ],
//             [
//                 0.12894571235314983,
//                 0.6251964232705811
//             ],
//             [
//                 0.13,
//                 0.622651147734913
//             ],
//             [
//                 0.13,
//                 0.62
//             ]
//         ],
//         "data28": [
//             [
//                 0.2,
//                 0.5384248210023866,
//                 0.3656806046893895,
//                 0.3484061830580898,
//                 0.33113176142679007,
//                 0.29658291816419063,
//                 0.2620340749015912,
//                 0.15838754511379294
//             ],
//             [
//                 0.24000000000000002,
//                 0.5384248210023866,
//                 0.3656806046893895,
//                 0.3484061830580898,
//                 0.33113176142679007,
//                 0.29658291816419063,
//                 0.2620340749015912,
//                 0.15838754511379294
//             ],
//             [
//                 0.24000000000000002,
//                 0.3656806046893895,
//                 0.3484061830580898,
//                 0.33113176142679007,
//                 0.29658291816419063,
//                 0.2620340749015912,
//                 0.15838754511379294,
//                 0.09999999999999991
//             ],
//             [
//                 0.2,
//                 0.3656806046893895,
//                 0.3484061830580898,
//                 0.33113176142679007,
//                 0.29658291816419063,
//                 0.2620340749015912,
//                 0.15838754511379294,
//                 0.09999999999999991
//             ]
//         ],
//         "data29": [
//             [
//                 0.24000000000000005,
//                 0.5384248210023866
//             ],
//             [
//                 0.24000000000000005,
//                 0.5437271164722127
//             ],
//             [
//                 0.2378914247062997,
//                 0.5488176675435489
//             ],
//             [
//                 0.23414213562373098,
//                 0.5525669566261175
//             ],
//             [
//                 0.23039284654116227,
//                 0.5563162457086863
//             ],
//             [
//                 0.22530229546982608,
//                 0.5584248210023867
//             ],
//             [
//                 0.22000000000000003,
//                 0.5584248210023867
//             ],
//             [
//                 0.21469770453017398,
//                 0.5584248210023867
//             ],
//             [
//                 0.2096071534588378,
//                 0.5563162457086863
//             ],
//             [
//                 0.20585786437626907,
//                 0.5525669566261175
//             ],
//             [
//                 0.20210857529370035,
//                 0.5488176675435489
//             ],
//             [
//                 0.2,
//                 0.5437271164722127
//             ],
//             [
//                 0.2,
//                 0.5384248210023866
//             ],
//             [
//                 0.20001000000000002,
//                 0.5384248210023866
//             ],
//             [
//                 0.20001000000000002,
//                 0.5437244653244778
//             ],
//             [
//                 0.2021175210060535,
//                 0.5488124711202783
//             ],
//             [
//                 0.20586493544408094,
//                 0.5525598855583057
//             ],
//             [
//                 0.20961234988210836,
//                 0.5563072999963332
//             ],
//             [
//                 0.2147003556779089,
//                 0.5584148210023866
//             ],
//             [
//                 0.22000000000000003,
//                 0.5584148210023866
//             ],
//             [
//                 0.22529964432209118,
//                 0.5584148210023866
//             ],
//             [
//                 0.2303876501178917,
//                 0.5563072999963332
//             ],
//             [
//                 0.23413506455591912,
//                 0.5525598855583057
//             ],
//             [
//                 0.23788247899394654,
//                 0.5488124711202783
//             ],
//             [
//                 0.23999000000000004,
//                 0.5437244653244778
//             ],
//             [
//                 0.23999000000000004,
//                 0.5384248210023866
//             ]
//         ],
//         "data30": [
//             [
//                 0.2,
//                 0.3441212558643089
//             ],
//             [
//                 0.2,
//                 0.3388189603944829
//             ],
//             [
//                 0.20210857529370035,
//                 0.3337284093231467
//             ],
//             [
//                 0.20585786437626907,
//                 0.32997912024057796
//             ],
//             [
//                 0.2096071534588378,
//                 0.32622983115800924
//             ],
//             [
//                 0.21469770453017398,
//                 0.3241212558643089
//             ],
//             [
//                 0.22000000000000003,
//                 0.3241212558643089
//             ],
//             [
//                 0.22530229546982608,
//                 0.3241212558643089
//             ],
//             [
//                 0.23039284654116227,
//                 0.32622983115800924
//             ],
//             [
//                 0.23414213562373098,
//                 0.32997912024057796
//             ],
//             [
//                 0.2378914247062997,
//                 0.3337284093231467
//             ],
//             [
//                 0.24000000000000002,
//                 0.33881896039448284
//             ],
//             [
//                 0.24000000000000005,
//                 0.3441212558643089
//             ],
//             [
//                 0.23000000000000004,
//                 0.3441212558643089
//             ],
//             [
//                 0.23000000000000004,
//                 0.3414701081293959
//             ],
//             [
//                 0.22894571235314987,
//                 0.3389248325937278
//             ],
//             [
//                 0.2270710678118655,
//                 0.3370501880524434
//             ],
//             [
//                 0.22519642327058115,
//                 0.3351755435111591
//             ],
//             [
//                 0.22265114773491304,
//                 0.3341212558643089
//             ],
//             [
//                 0.22000000000000003,
//                 0.3341212558643089
//             ],
//             [
//                 0.217348852265087,
//                 0.3341212558643089
//             ],
//             [
//                 0.2148035767294189,
//                 0.3351755435111591
//             ],
//             [
//                 0.21292893218813455,
//                 0.33705018805244347
//             ],
//             [
//                 0.2110542876468502,
//                 0.3389248325937278
//             ],
//             [
//                 0.21000000000000002,
//                 0.3414701081293959
//             ],
//             [
//                 0.21000000000000002,
//                 0.3441212558643089
//             ]
//         ],
//         "data31": [
//             [
//                 0.24000000000000005,
//                 0.3441212558643089
//             ],
//             [
//                 0.24000000000000005,
//                 0.34942355133413494
//             ],
//             [
//                 0.2378914247062997,
//                 0.35451410240547115
//             ],
//             [
//                 0.23414213562373098,
//                 0.3582633914880399
//             ],
//             [
//                 0.23039284654116227,
//                 0.3620126805706086
//             ],
//             [
//                 0.22530229546982608,
//                 0.36412125586430893
//             ],
//             [
//                 0.22000000000000003,
//                 0.36412125586430893
//             ],
//             [
//                 0.21469770453017398,
//                 0.36412125586430893
//             ],
//             [
//                 0.2096071534588378,
//                 0.3620126805706086
//             ],
//             [
//                 0.20585786437626907,
//                 0.3582633914880399
//             ],
//             [
//                 0.20210857529370035,
//                 0.35451410240547115
//             ],
//             [
//                 0.2,
//                 0.349423551334135
//             ],
//             [
//                 0.2,
//                 0.3441212558643089
//             ],
//             [
//                 0.21000000000000002,
//                 0.3441212558643089
//             ],
//             [
//                 0.21000000000000002,
//                 0.34677240359922196
//             ],
//             [
//                 0.2110542876468502,
//                 0.34931767913489004
//             ],
//             [
//                 0.21292893218813455,
//                 0.35119232367617437
//             ],
//             [
//                 0.2148035767294189,
//                 0.35306696821745875
//             ],
//             [
//                 0.21734885226508702,
//                 0.3541212558643089
//             ],
//             [
//                 0.22000000000000003,
//                 0.3541212558643089
//             ],
//             [
//                 0.22265114773491307,
//                 0.3541212558643089
//             ],
//             [
//                 0.22519642327058115,
//                 0.35306696821745875
//             ],
//             [
//                 0.2270710678118655,
//                 0.35119232367617437
//             ],
//             [
//                 0.22894571235314987,
//                 0.34931767913489004
//             ],
//             [
//                 0.23000000000000004,
//                 0.34677240359922196
//             ],
//             [
//                 0.23000000000000004,
//                 0.3441212558643089
//             ]
//         ],
//         "data32": [
//             [
//                 0.30000000000000004,
//                 0.81145584725537,
//                 0.6254543185611556,
//                 0.6068541656917342,
//                 0.5882540128223128,
//                 0.5510537070834699
//             ],
//             [
//                 0.34,
//                 0.81145584725537,
//                 0.6254543185611556,
//                 0.6068541656917342,
//                 0.5882540128223128,
//                 0.5510537070834699
//             ],
//             [
//                 0.34,
//                 0.6254543185611556,
//                 0.6068541656917342,
//                 0.5882540128223128,
//                 0.5510537070834699,
//                 0.10000000000000003
//             ],
//             [
//                 0.30000000000000004,
//                 0.6254543185611556,
//                 0.6068541656917342,
//                 0.5882540128223128,
//                 0.5510537070834699,
//                 0.10000000000000003
//             ]
//         ],
//         "data33": [
//             [
//                 0.3400000000000001,
//                 0.81145584725537
//             ],
//             [
//                 0.3400000000000001,
//                 0.8167581427251961
//             ],
//             [
//                 0.33789142470629974,
//                 0.8218486937965322
//             ],
//             [
//                 0.334142135623731,
//                 0.8255979828791009
//             ],
//             [
//                 0.3303928465411623,
//                 0.8293472719616697
//             ],
//             [
//                 0.3253022954698261,
//                 0.83145584725537
//             ],
//             [
//                 0.32000000000000006,
//                 0.83145584725537
//             ],
//             [
//                 0.31469770453017404,
//                 0.83145584725537
//             ],
//             [
//                 0.3096071534588378,
//                 0.8293472719616697
//             ],
//             [
//                 0.3058578643762691,
//                 0.8255979828791009
//             ],
//             [
//                 0.3021085752937004,
//                 0.8218486937965322
//             ],
//             [
//                 0.30000000000000004,
//                 0.8167581427251961
//             ],
//             [
//                 0.30000000000000004,
//                 0.81145584725537
//             ],
//             [
//                 0.30001000000000005,
//                 0.81145584725537
//             ],
//             [
//                 0.30001000000000005,
//                 0.8167554915774612
//             ],
//             [
//                 0.30211752100605355,
//                 0.8218434973732617
//             ],
//             [
//                 0.305864935444081,
//                 0.8255909118112891
//             ],
//             [
//                 0.3096123498821084,
//                 0.8293383262493165
//             ],
//             [
//                 0.31470035567790894,
//                 0.83144584725537
//             ],
//             [
//                 0.32000000000000006,
//                 0.83144584725537
//             ],
//             [
//                 0.3252996443220912,
//                 0.83144584725537
//             ],
//             [
//                 0.33038765011789173,
//                 0.8293383262493165
//             ],
//             [
//                 0.3341350645559191,
//                 0.8255909118112891
//             ],
//             [
//                 0.3378824789939466,
//                 0.8218434973732617
//             ],
//             [
//                 0.33999000000000007,
//                 0.8167554915774612
//             ],
//             [
//                 0.33999000000000007,
//                 0.81145584725537
//             ]
//         ],
//         "data34": [
//             [
//                 0.30000000000000004,
//                 0.1,
//                 0.4
//             ],
//             [
//                 0.30000000000000004,
//                 0.09469770453017395,
//                 0.4
//             ],
//             [
//                 0.3021085752937004,
//                 0.08960715345883777,
//                 0.40210857529370037
//             ],
//             [
//                 0.3058578643762691,
//                 0.08585786437626906,
//                 0.4058578643762691
//             ],
//             [
//                 0.3096071534588378,
//                 0.08210857529370036,
//                 0.4096071534588378
//             ],
//             [
//                 0.31469770453017404,
//                 0.08000000000000002,
//                 0.414697704530174
//             ],
//             [
//                 0.32000000000000006,
//                 0.08000000000000002,
//                 0.42000000000000004
//             ],
//             [
//                 0.3253022954698261,
//                 0.08000000000000002,
//                 0.42530229546982606
//             ],
//             [
//                 0.3303928465411623,
//                 0.08210857529370036,
//                 0.4303928465411623
//             ],
//             [
//                 0.334142135623731,
//                 0.08585786437626906,
//                 0.434142135623731
//             ],
//             [
//                 0.33789142470629974,
//                 0.08960715345883777,
//                 0.4378914247062997
//             ],
//             [
//                 0.34,
//                 0.09469770453017395,
//                 0.44
//             ],
//             [
//                 0.3400000000000001,
//                 0.1,
//                 0.44000000000000006
//             ],
//             [
//                 0.33999000000000007,
//                 0.1,
//                 0.43999000000000005
//             ],
//             [
//                 0.33999000000000007,
//                 0.09470035567790887,
//                 0.43999000000000005
//             ],
//             [
//                 0.3378824789939466,
//                 0.08961234988210835,
//                 0.43788247899394656
//             ],
//             [
//                 0.3341350645559191,
//                 0.08586493544408093,
//                 0.4341350645559191
//             ],
//             [
//                 0.33038765011789173,
//                 0.0821175210060535,
//                 0.4303876501178917
//             ],
//             [
//                 0.3252996443220912,
//                 0.08001000000000001,
//                 0.42529964432209116
//             ],
//             [
//                 0.32000000000000006,
//                 0.08001000000000001,
//                 0.42000000000000004
//             ],
//             [
//                 0.31470035567790894,
//                 0.08001000000000001,
//                 0.4147003556779089
//             ],
//             [
//                 0.3096123498821084,
//                 0.0821175210060535,
//                 0.4096123498821084
//             ],
//             [
//                 0.305864935444081,
//                 0.08586493544408093,
//                 0.405864935444081
//             ],
//             [
//                 0.30211752100605355,
//                 0.08961234988210835,
//                 0.4021175210060535
//             ],
//             [
//                 0.30001000000000005,
//                 0.09470035567790888,
//                 0.40001000000000003
//             ],
//             [
//                 0.30001000000000005,
//                 0.1,
//                 0.40001000000000003
//             ]
//         ],
//         "data35": [
//             [
//                 0.30000000000000004,
//                 0.6320822807650667
//             ],
//             [
//                 0.30000000000000004,
//                 0.6267799852952406
//             ],
//             [
//                 0.3021085752937004,
//                 0.6216894342239044
//             ],
//             [
//                 0.3058578643762691,
//                 0.6179401451413358
//             ],
//             [
//                 0.3096071534588378,
//                 0.614190856058767
//             ],
//             [
//                 0.31469770453017404,
//                 0.6120822807650667
//             ],
//             [
//                 0.32000000000000006,
//                 0.6120822807650667
//             ],
//             [
//                 0.3253022954698261,
//                 0.6120822807650667
//             ],
//             [
//                 0.3303928465411623,
//                 0.614190856058767
//             ],
//             [
//                 0.334142135623731,
//                 0.6179401451413358
//             ],
//             [
//                 0.33789142470629974,
//                 0.6216894342239044
//             ],
//             [
//                 0.34,
//                 0.6267799852952406
//             ],
//             [
//                 0.3400000000000001,
//                 0.6320822807650667
//             ],
//             [
//                 0.33000000000000007,
//                 0.6320822807650667
//             ],
//             [
//                 0.33000000000000007,
//                 0.6294311330301536
//             ],
//             [
//                 0.3289457123531499,
//                 0.6268858574944856
//             ],
//             [
//                 0.3270710678118655,
//                 0.6250112129532012
//             ],
//             [
//                 0.3251964232705812,
//                 0.6231365684119169
//             ],
//             [
//                 0.3226511477349131,
//                 0.6220822807650667
//             ],
//             [
//                 0.32000000000000006,
//                 0.6220822807650667
//             ],
//             [
//                 0.317348852265087,
//                 0.6220822807650667
//             ],
//             [
//                 0.31480357672941894,
//                 0.6231365684119169
//             ],
//             [
//                 0.3129289321881346,
//                 0.6250112129532012
//             ],
//             [
//                 0.3110542876468502,
//                 0.6268858574944856
//             ],
//             [
//                 0.31000000000000005,
//                 0.6294311330301536
//             ],
//             [
//                 0.31000000000000005,
//                 0.6320822807650667
//             ]
//         ],
//         "data36": [
//             [
//                 0.3400000000000001,
//                 0.6320822807650667
//             ],
//             [
//                 0.3400000000000001,
//                 0.6373845762348928
//             ],
//             [
//                 0.33789142470629974,
//                 0.6424751273062289
//             ],
//             [
//                 0.334142135623731,
//                 0.6462244163887976
//             ],
//             [
//                 0.3303928465411623,
//                 0.6499737054713663
//             ],
//             [
//                 0.3253022954698261,
//                 0.6520822807650667
//             ],
//             [
//                 0.32000000000000006,
//                 0.6520822807650667
//             ],
//             [
//                 0.31469770453017404,
//                 0.6520822807650667
//             ],
//             [
//                 0.3096071534588378,
//                 0.6499737054713663
//             ],
//             [
//                 0.3058578643762691,
//                 0.6462244163887976
//             ],
//             [
//                 0.3021085752937004,
//                 0.6424751273062289
//             ],
//             [
//                 0.30000000000000004,
//                 0.6373845762348928
//             ],
//             [
//                 0.30000000000000004,
//                 0.6320822807650667
//             ],
//             [
//                 0.31000000000000005,
//                 0.6320822807650667
//             ],
//             [
//                 0.31000000000000005,
//                 0.6347334284999797
//             ],
//             [
//                 0.3110542876468502,
//                 0.6372787040356478
//             ],
//             [
//                 0.3129289321881346,
//                 0.6391533485769322
//             ],
//             [
//                 0.31480357672941894,
//                 0.6410279931182165
//             ],
//             [
//                 0.317348852265087,
//                 0.6420822807650667
//             ],
//             [
//                 0.32000000000000006,
//                 0.6420822807650667
//             ],
//             [
//                 0.3226511477349131,
//                 0.6420822807650667
//             ],
//             [
//                 0.3251964232705812,
//                 0.6410279931182165
//             ],
//             [
//                 0.3270710678118655,
//                 0.6391533485769322
//             ],
//             [
//                 0.3289457123531499,
//                 0.6372787040356478
//             ],
//             [
//                 0.33000000000000007,
//                 0.6347334284999797
//             ],
//             [
//                 0.33000000000000007,
//                 0.6320822807650667
//             ]
//         ],
//         "data37": [
//             [
//                 0.4,
//                 0.6973216653407585,
//                 0.5155992238011301,
//                 0.4610824913392416,
//                 0.4247380030313159,
//                 0.4065657588773531
//             ],
//             [
//                 0.44,
//                 0.6973216653407585,
//                 0.5155992238011301,
//                 0.4610824913392416,
//                 0.4247380030313159,
//                 0.4065657588773531
//             ],
//             [
//                 0.44,
//                 0.5155992238011301,
//                 0.4610824913392416,
//                 0.4247380030313159,
//                 0.4065657588773531,
//                 0.10000000000000003
//             ],
//             [
//                 0.4,
//                 0.5155992238011301,
//                 0.4610824913392416,
//                 0.4247380030313159,
//                 0.4065657588773531,
//                 0.10000000000000003
//             ]
//         ],
//         "data38": [
//             [
//                 0.44000000000000006,
//                 0.6973216653407585
//             ],
//             [
//                 0.44000000000000006,
//                 0.7026239608105845
//             ],
//             [
//                 0.4378914247062997,
//                 0.7077145118819207
//             ],
//             [
//                 0.434142135623731,
//                 0.7114638009644894
//             ],
//             [
//                 0.4303928465411623,
//                 0.7152130900470581
//             ],
//             [
//                 0.42530229546982606,
//                 0.7173216653407585
//             ],
//             [
//                 0.42000000000000004,
//                 0.7173216653407585
//             ],
//             [
//                 0.414697704530174,
//                 0.7173216653407585
//             ],
//             [
//                 0.4096071534588378,
//                 0.7152130900470581
//             ],
//             [
//                 0.4058578643762691,
//                 0.7114638009644894
//             ],
//             [
//                 0.40210857529370037,
//                 0.7077145118819207
//             ],
//             [
//                 0.4,
//                 0.7026239608105845
//             ],
//             [
//                 0.4,
//                 0.6973216653407585
//             ],
//             [
//                 0.40001000000000003,
//                 0.6973216653407585
//             ],
//             [
//                 0.40001000000000003,
//                 0.7026213096628496
//             ],
//             [
//                 0.4021175210060535,
//                 0.7077093154586501
//             ],
//             [
//                 0.405864935444081,
//                 0.7114567298966775
//             ],
//             [
//                 0.4096123498821084,
//                 0.7152041443347049
//             ],
//             [
//                 0.4147003556779089,
//                 0.7173116653407584
//             ],
//             [
//                 0.42000000000000004,
//                 0.7173116653407584
//             ],
//             [
//                 0.42529964432209116,
//                 0.7173116653407584
//             ],
//             [
//                 0.4303876501178917,
//                 0.7152041443347049
//             ],
//             [
//                 0.4341350645559191,
//                 0.7114567298966775
//             ],
//             [
//                 0.43788247899394656,
//                 0.7077093154586501
//             ],
//             [
//                 0.43999000000000005,
//                 0.7026213096628496
//             ],
//             [
//                 0.43999000000000005,
//                 0.6973216653407585
//             ]
//         ],
//         "data39": [
//             [
//                 0.4,
//                 0.4445831829664381
//             ],
//             [
//                 0.4,
//                 0.4392808874966121
//             ],
//             [
//                 0.40210857529370037,
//                 0.4341903364252759
//             ],
//             [
//                 0.4058578643762691,
//                 0.43044104734270716
//             ],
//             [
//                 0.4096071534588378,
//                 0.42669175826013844
//             ],
//             [
//                 0.414697704530174,
//                 0.42458318296643816
//             ],
//             [
//                 0.42000000000000004,
//                 0.42458318296643816
//             ],
//             [
//                 0.42530229546982606,
//                 0.42458318296643816
//             ],
//             [
//                 0.4303928465411623,
//                 0.42669175826013844
//             ],
//             [
//                 0.434142135623731,
//                 0.43044104734270716
//             ],
//             [
//                 0.4378914247062997,
//                 0.4341903364252759
//             ],
//             [
//                 0.44,
//                 0.4392808874966121
//             ],
//             [
//                 0.44000000000000006,
//                 0.4445831829664381
//             ],
//             [
//                 0.43000000000000005,
//                 0.4445831829664381
//             ],
//             [
//                 0.43000000000000005,
//                 0.4419320352315251
//             ],
//             [
//                 0.4289457123531499,
//                 0.439386759695857
//             ],
//             [
//                 0.4270710678118655,
//                 0.43751211515457267
//             ],
//             [
//                 0.42519642327058116,
//                 0.4356374706132883
//             ],
//             [
//                 0.4226511477349131,
//                 0.4345831829664381
//             ],
//             [
//                 0.42000000000000004,
//                 0.4345831829664381
//             ],
//             [
//                 0.417348852265087,
//                 0.4345831829664381
//             ],
//             [
//                 0.4148035767294189,
//                 0.4356374706132883
//             ],
//             [
//                 0.4129289321881346,
//                 0.43751211515457267
//             ],
//             [
//                 0.4110542876468502,
//                 0.439386759695857
//             ],
//             [
//                 0.41000000000000003,
//                 0.4419320352315251
//             ],
//             [
//                 0.41000000000000003,
//                 0.4445831829664381
//             ]
//         ],
//         "data40": [
//             [
//                 0.44000000000000006,
//                 0.4445831829664381
//             ],
//             [
//                 0.44000000000000006,
//                 0.44988547843626414
//             ],
//             [
//                 0.4378914247062997,
//                 0.45497602950760035
//             ],
//             [
//                 0.434142135623731,
//                 0.4587253185901691
//             ],
//             [
//                 0.4303928465411623,
//                 0.4624746076727378
//             ],
//             [
//                 0.42530229546982606,
//                 0.4645831829664381
//             ],
//             [
//                 0.42000000000000004,
//                 0.4645831829664381
//             ],
//             [
//                 0.414697704530174,
//                 0.4645831829664381
//             ],
//             [
//                 0.4096071534588378,
//                 0.4624746076727378
//             ],
//             [
//                 0.4058578643762691,
//                 0.4587253185901691
//             ],
//             [
//                 0.40210857529370037,
//                 0.45497602950760035
//             ],
//             [
//                 0.4,
//                 0.44988547843626414
//             ],
//             [
//                 0.4,
//                 0.4445831829664381
//             ],
//             [
//                 0.41000000000000003,
//                 0.4445831829664381
//             ],
//             [
//                 0.41000000000000003,
//                 0.44723433070135116
//             ],
//             [
//                 0.4110542876468502,
//                 0.44977960623701924
//             ],
//             [
//                 0.4129289321881346,
//                 0.45165425077830357
//             ],
//             [
//                 0.4148035767294189,
//                 0.45352889531958795
//             ],
//             [
//                 0.417348852265087,
//                 0.4545831829664381
//             ],
//             [
//                 0.42000000000000004,
//                 0.4545831829664381
//             ],
//             [
//                 0.4226511477349131,
//                 0.4545831829664381
//             ],
//             [
//                 0.42519642327058116,
//                 0.45352889531958795
//             ],
//             [
//                 0.4270710678118655,
//                 0.45165425077830357
//             ],
//             [
//                 0.4289457123531499,
//                 0.44977960623701924
//             ],
//             [
//                 0.43000000000000005,
//                 0.44723433070135116
//             ],
//             [
//                 0.43000000000000005,
//                 0.4445831829664381
//             ]
//         ],
//         "data41": [
//             [
//                 0.5,
//                 0.7045346062052507,
//                 0.5225006988865964,
//                 0.5042973081547311
//             ],
//             [
//                 0.54,
//                 0.7045346062052507,
//                 0.5225006988865964,
//                 0.5042973081547311
//             ],
//             [
//                 0.54,
//                 0.5225006988865964,
//                 0.5042973081547311,
//                 0.09999999999999998
//             ],
//             [
//                 0.5,
//                 0.5225006988865964,
//                 0.5042973081547311,
//                 0.09999999999999998
//             ]
//         ],
//         "data42": [
//             [
//                 0.54,
//                 0.7045346062052507
//             ],
//             [
//                 0.54,
//                 0.7098369016750767
//             ],
//             [
//                 0.5378914247062997,
//                 0.7149274527464129
//             ],
//             [
//                 0.534142135623731,
//                 0.7186767418289817
//             ],
//             [
//                 0.5303928465411623,
//                 0.7224260309115503
//             ],
//             [
//                 0.5253022954698261,
//                 0.7245346062052507
//             ],
//             [
//                 0.52,
//                 0.7245346062052507
//             ],
//             [
//                 0.5146977045301739,
//                 0.7245346062052507
//             ],
//             [
//                 0.5096071534588378,
//                 0.7224260309115503
//             ],
//             [
//                 0.505857864376269,
//                 0.7186767418289817
//             ],
//             [
//                 0.5021085752937003,
//                 0.7149274527464129
//             ],
//             [
//                 0.5,
//                 0.7098369016750767
//             ],
//             [
//                 0.5,
//                 0.7045346062052507
//             ],
//             [
//                 0.50001,
//                 0.7045346062052507
//             ],
//             [
//                 0.50001,
//                 0.7098342505273418
//             ],
//             [
//                 0.5021175210060534,
//                 0.7149222563231423
//             ],
//             [
//                 0.505864935444081,
//                 0.7186696707611697
//             ],
//             [
//                 0.5096123498821084,
//                 0.7224170851991972
//             ],
//             [
//                 0.5147003556779088,
//                 0.7245246062052507
//             ],
//             [
//                 0.52,
//                 0.7245246062052507
//             ],
//             [
//                 0.5252996443220912,
//                 0.7245246062052507
//             ],
//             [
//                 0.5303876501178917,
//                 0.7224170851991972
//             ],
//             [
//                 0.5341350645559191,
//                 0.7186696707611697
//             ],
//             [
//                 0.5378824789939466,
//                 0.7149222563231423
//             ],
//             [
//                 0.5399900000000001,
//                 0.7098342505273418
//             ],
//             [
//                 0.5399900000000001,
//                 0.7045346062052507
//             ]
//         ],
//         "data43": [
//             [
//                 0.5,
//                 0.1,
//                 0.6000000000000001,
//                 0.7000000000000001,
//                 0.8,
//                 0.9,
//                 1.0,
//                 1.1,
//                 1.2000000000000002,
//                 1.3,
//                 1.4000000000000001,
//                 1.5,
//                 1.6,
//                 1.7000000000000002,
//                 1.8,
//                 1.9000000000000001,
//                 2.0,
//                 2.1,
//                 2.2
//             ],
//             [
//                 0.5,
//                 0.09469770453017395,
//                 0.6000000000000001,
//                 0.7000000000000001,
//                 0.8,
//                 0.9,
//                 1.0,
//                 1.1,
//                 1.2000000000000002,
//                 1.3,
//                 1.4000000000000001,
//                 1.5,
//                 1.6,
//                 1.7000000000000002,
//                 1.8,
//                 1.9000000000000001,
//                 2.0,
//                 2.1,
//                 2.2
//             ],
//             [
//                 0.5021085752937003,
//                 0.08960715345883775,
//                 0.6021085752937004,
//                 0.7021085752937004,
//                 0.8021085752937004,
//                 0.9021085752937004,
//                 1.0021085752937002,
//                 1.1021085752937003,
//                 1.2021085752937004,
//                 1.3021085752937003,
//                 1.4021085752937004,
//                 1.5021085752937002,
//                 1.6021085752937003,
//                 1.7021085752937004,
//                 1.8021085752937003,
//                 1.9021085752937004,
//                 2.0021085752937005,
//                 2.1021085752937005,
//                 2.2021085752937006
//             ],
//             [
//                 0.505857864376269,
//                 0.08585786437626905,
//                 0.6058578643762691,
//                 0.7058578643762691,
//                 0.805857864376269,
//                 0.905857864376269,
//                 1.005857864376269,
//                 1.105857864376269,
//                 1.2058578643762692,
//                 1.305857864376269,
//                 1.4058578643762691,
//                 1.505857864376269,
//                 1.605857864376269,
//                 1.7058578643762692,
//                 1.805857864376269,
//                 1.9058578643762691,
//                 2.005857864376269,
//                 2.105857864376269,
//                 2.205857864376269
//             ],
//             [
//                 0.5096071534588378,
//                 0.08210857529370033,
//                 0.6096071534588379,
//                 0.7096071534588378,
//                 0.8096071534588378,
//                 0.9096071534588378,
//                 1.0096071534588378,
//                 1.1096071534588379,
//                 1.209607153458838,
//                 1.3096071534588378,
//                 1.409607153458838,
//                 1.5096071534588378,
//                 1.6096071534588379,
//                 1.709607153458838,
//                 1.8096071534588378,
//                 1.909607153458838,
//                 2.0096071534588376,
//                 2.1096071534588376,
//                 2.2096071534588377
//             ],
//             [
//                 0.5146977045301739,
//                 0.07999999999999999,
//                 0.614697704530174,
//                 0.714697704530174,
//                 0.814697704530174,
//                 0.914697704530174,
//                 1.014697704530174,
//                 1.114697704530174,
//                 1.2146977045301741,
//                 1.314697704530174,
//                 1.414697704530174,
//                 1.514697704530174,
//                 1.614697704530174,
//                 1.7146977045301741,
//                 1.814697704530174,
//                 1.914697704530174,
//                 2.014697704530174,
//                 2.1146977045301742,
//                 2.2146977045301743
//             ],
//             [
//                 0.52,
//                 0.07999999999999999,
//                 0.6200000000000001,
//                 0.7200000000000001,
//                 0.8200000000000001,
//                 0.92,
//                 1.02,
//                 1.12,
//                 1.2200000000000002,
//                 1.32,
//                 1.4200000000000002,
//                 1.52,
//                 1.62,
//                 1.7200000000000002,
//                 1.82,
//                 1.9200000000000002,
//                 2.02,
//                 2.12,
//                 2.22
//             ],
//             [
//                 0.5253022954698261,
//                 0.07999999999999999,
//                 0.6253022954698262,
//                 0.7253022954698262,
//                 0.8253022954698261,
//                 0.9253022954698261,
//                 1.025302295469826,
//                 1.1253022954698262,
//                 1.2253022954698263,
//                 1.3253022954698261,
//                 1.4253022954698262,
//                 1.525302295469826,
//                 1.6253022954698262,
//                 1.7253022954698263,
//                 1.8253022954698261,
//                 1.9253022954698262,
//                 2.025302295469826,
//                 2.125302295469826,
//                 2.225302295469826
//             ],
//             [
//                 0.5303928465411623,
//                 0.08210857529370033,
//                 0.6303928465411623,
//                 0.7303928465411623,
//                 0.8303928465411623,
//                 0.9303928465411623,
//                 1.0303928465411623,
//                 1.1303928465411623,
//                 1.2303928465411624,
//                 1.3303928465411623,
//                 1.4303928465411624,
//                 1.5303928465411623,
//                 1.6303928465411623,
//                 1.7303928465411624,
//                 1.8303928465411623,
//                 1.9303928465411624,
//                 2.0303928465411625,
//                 2.1303928465411626,
//                 2.2303928465411627
//             ],
//             [
//                 0.534142135623731,
//                 0.08585786437626904,
//                 0.6341421356237311,
//                 0.7341421356237311,
//                 0.8341421356237311,
//                 0.934142135623731,
//                 1.034142135623731,
//                 1.1341421356237311,
//                 1.2341421356237312,
//                 1.334142135623731,
//                 1.4341421356237312,
//                 1.534142135623731,
//                 1.6341421356237311,
//                 1.7341421356237312,
//                 1.834142135623731,
//                 1.9341421356237312,
//                 2.034142135623731,
//                 2.134142135623731,
//                 2.234142135623731
//             ],
//             [
//                 0.5378914247062997,
//                 0.08960715345883775,
//                 0.6378914247062998,
//                 0.7378914247062998,
//                 0.8378914247062997,
//                 0.9378914247062997,
//                 1.0378914247062996,
//                 1.1378914247062997,
//                 1.2378914247062998,
//                 1.3378914247062998,
//                 1.4378914247063,
//                 1.5378914247062996,
//                 1.6378914247062997,
//                 1.7378914247062998,
//                 1.8378914247062998,
//                 1.9378914247063,
//                 2.0378914247062996,
//                 2.1378914247062997,
//                 2.2378914247062998
//             ],
//             [
//                 0.54,
//                 0.09469770453017395,
//                 0.6400000000000001,
//                 0.7400000000000001,
//                 0.8400000000000001,
//                 0.9400000000000001,
//                 1.04,
//                 1.1400000000000001,
//                 1.2400000000000002,
//                 1.34,
//                 1.4400000000000002,
//                 1.54,
//                 1.6400000000000001,
//                 1.7400000000000002,
//                 1.84,
//                 1.9400000000000002,
//                 2.04,
//                 2.14,
//                 2.24
//             ],
//             [
//                 0.54,
//                 0.1,
//                 0.6400000000000001,
//                 0.7400000000000001,
//                 0.8400000000000001,
//                 0.9400000000000001,
//                 1.04,
//                 1.1400000000000001,
//                 1.2400000000000002,
//                 1.34,
//                 1.4400000000000002,
//                 1.54,
//                 1.6400000000000001,
//                 1.7400000000000002,
//                 1.84,
//                 1.9400000000000002,
//                 2.04,
//                 2.14,
//                 2.24
//             ],
//             [
//                 0.5399900000000001,
//                 0.1,
//                 0.6399900000000002,
//                 0.7399900000000001,
//                 0.8399900000000001,
//                 0.9399900000000001,
//                 1.03999,
//                 1.13999,
//                 1.2399900000000001,
//                 1.33999,
//                 1.43999,
//                 1.53999,
//                 1.63999,
//                 1.7399900000000001,
//                 1.83999,
//                 1.93999,
//                 2.03999,
//                 2.13999,
//                 2.23999
//             ],
//             [
//                 0.5399900000000001,
//                 0.09470035567790885,
//                 0.6399900000000002,
//                 0.7399900000000001,
//                 0.8399900000000001,
//                 0.9399900000000001,
//                 1.03999,
//                 1.13999,
//                 1.2399900000000001,
//                 1.33999,
//                 1.43999,
//                 1.53999,
//                 1.63999,
//                 1.7399900000000001,
//                 1.83999,
//                 1.93999,
//                 2.03999,
//                 2.13999,
//                 2.23999
//             ],
//             [
//                 0.5378824789939466,
//                 0.08961234988210834,
//                 0.6378824789939467,
//                 0.7378824789939467,
//                 0.8378824789939466,
//                 0.9378824789939466,
//                 1.0378824789939465,
//                 1.1378824789939466,
//                 1.2378824789939467,
//                 1.3378824789939465,
//                 1.4378824789939466,
//                 1.5378824789939465,
//                 1.6378824789939466,
//                 1.7378824789939467,
//                 1.8378824789939465,
//                 1.9378824789939466,
//                 2.0378824789939465,
//                 2.1378824789939466,
//                 2.2378824789939467
//             ],
//             [
//                 0.5341350645559191,
//                 0.0858649354440809,
//                 0.6341350645559192,
//                 0.7341350645559191,
//                 0.8341350645559191,
//                 0.9341350645559191,
//                 1.034135064555919,
//                 1.1341350645559192,
//                 1.2341350645559193,
//                 1.3341350645559191,
//                 1.4341350645559192,
//                 1.534135064555919,
//                 1.6341350645559192,
//                 1.7341350645559193,
//                 1.8341350645559191,
//                 1.9341350645559192,
//                 2.0341350645559193,
//                 2.1341350645559194,
//                 2.2341350645559195
//             ],
//             [
//                 0.5303876501178917,
//                 0.08211752100605348,
//                 0.6303876501178918,
//                 0.7303876501178918,
//                 0.8303876501178917,
//                 0.9303876501178917,
//                 1.0303876501178917,
//                 1.1303876501178918,
//                 1.2303876501178919,
//                 1.3303876501178917,
//                 1.4303876501178918,
//                 1.5303876501178917,
//                 1.6303876501178918,
//                 1.7303876501178919,
//                 1.8303876501178917,
//                 1.9303876501178918,
//                 2.0303876501178917,
//                 2.1303876501178918,
//                 2.230387650117892
//             ],
//             [
//                 0.5252996443220912,
//                 0.08000999999999998,
//                 0.6252996443220913,
//                 0.7252996443220913,
//                 0.8252996443220912,
//                 0.9252996443220912,
//                 1.0252996443220912,
//                 1.1252996443220913,
//                 1.2252996443220914,
//                 1.3252996443220912,
//                 1.4252996443220913,
//                 1.5252996443220912,
//                 1.6252996443220913,
//                 1.7252996443220914,
//                 1.8252996443220912,
//                 1.9252996443220913,
//                 2.025299644322091,
//                 2.1252996443220913,
//                 2.2252996443220914
//             ],
//             [
//                 0.52,
//                 0.08000999999999998,
//                 0.6200000000000001,
//                 0.7200000000000001,
//                 0.8200000000000001,
//                 0.92,
//                 1.02,
//                 1.12,
//                 1.2200000000000002,
//                 1.32,
//                 1.4200000000000002,
//                 1.52,
//                 1.62,
//                 1.7200000000000002,
//                 1.82,
//                 1.9200000000000002,
//                 2.02,
//                 2.12,
//                 2.22
//             ],
//             [
//                 0.5147003556779088,
//                 0.08000999999999998,
//                 0.6147003556779089,
//                 0.7147003556779089,
//                 0.8147003556779089,
//                 0.9147003556779089,
//                 1.0147003556779088,
//                 1.114700355677909,
//                 1.214700355677909,
//                 1.3147003556779089,
//                 1.414700355677909,
//                 1.5147003556779088,
//                 1.614700355677909,
//                 1.714700355677909,
//                 1.8147003556779089,
//                 1.914700355677909,
//                 2.014700355677909,
//                 2.114700355677909,
//                 2.214700355677909
//             ],
//             [
//                 0.5096123498821084,
//                 0.08211752100605348,
//                 0.6096123498821084,
//                 0.7096123498821084,
//                 0.8096123498821084,
//                 0.9096123498821084,
//                 1.0096123498821084,
//                 1.1096123498821084,
//                 1.2096123498821085,
//                 1.3096123498821084,
//                 1.4096123498821085,
//                 1.5096123498821084,
//                 1.6096123498821084,
//                 1.7096123498821085,
//                 1.8096123498821084,
//                 1.9096123498821085,
//                 2.0096123498821084,
//                 2.1096123498821084,
//                 2.2096123498821085
//             ],
//             [
//                 0.505864935444081,
//                 0.08586493544408091,
//                 0.605864935444081,
//                 0.705864935444081,
//                 0.805864935444081,
//                 0.905864935444081,
//                 1.005864935444081,
//                 1.105864935444081,
//                 1.2058649354440811,
//                 1.305864935444081,
//                 1.405864935444081,
//                 1.505864935444081,
//                 1.605864935444081,
//                 1.7058649354440811,
//                 1.805864935444081,
//                 1.905864935444081,
//                 2.0058649354440807,
//                 2.105864935444081,
//                 2.205864935444081
//             ],
//             [
//                 0.5021175210060534,
//                 0.08961234988210834,
//                 0.6021175210060535,
//                 0.7021175210060535,
//                 0.8021175210060535,
//                 0.9021175210060535,
//                 1.0021175210060536,
//                 1.1021175210060536,
//                 1.2021175210060537,
//                 1.3021175210060536,
//                 1.4021175210060537,
//                 1.5021175210060536,
//                 1.6021175210060536,
//                 1.7021175210060537,
//                 1.8021175210060536,
//                 1.9021175210060537,
//                 2.0021175210060536,
//                 2.1021175210060536,
//                 2.2021175210060537
//             ],
//             [
//                 0.50001,
//                 0.09470035567790887,
//                 0.60001,
//                 0.70001,
//                 0.80001,
//                 0.90001,
//                 1.00001,
//                 1.1000100000000002,
//                 1.2000100000000002,
//                 1.30001,
//                 1.4000100000000002,
//                 1.50001,
//                 1.6000100000000002,
//                 1.7000100000000002,
//                 1.80001,
//                 1.9000100000000002,
//                 2.00001,
//                 2.10001,
//                 2.2000100000000002
//             ],
//             [
//                 0.50001,
//                 0.1,
//                 0.60001,
//                 0.70001,
//                 0.80001,
//                 0.90001,
//                 1.00001,
//                 1.1000100000000002,
//                 1.2000100000000002,
//                 1.30001,
//                 1.4000100000000002,
//                 1.50001,
//                 1.6000100000000002,
//                 1.7000100000000002,
//                 1.80001,
//                 1.9000100000000002,
//                 2.00001,
//                 2.10001,
//                 2.2000100000000002
//             ]
//         ],
//         "data44": [
//             [
//                 0.5,
//                 0.5193143269577769
//             ],
//             [
//                 0.5,
//                 0.5140120314879508
//             ],
//             [
//                 0.5021085752937003,
//                 0.5089214804166147
//             ],
//             [
//                 0.505857864376269,
//                 0.5051721913340459
//             ],
//             [
//                 0.5096071534588378,
//                 0.5014229022514772
//             ],
//             [
//                 0.5146977045301739,
//                 0.4993143269577769
//             ],
//             [
//                 0.52,
//                 0.4993143269577769
//             ],
//             [
//                 0.5253022954698261,
//                 0.4993143269577769
//             ],
//             [
//                 0.5303928465411623,
//                 0.5014229022514772
//             ],
//             [
//                 0.534142135623731,
//                 0.5051721913340459
//             ],
//             [
//                 0.5378914247062997,
//                 0.5089214804166147
//             ],
//             [
//                 0.54,
//                 0.5140120314879508
//             ],
//             [
//                 0.54,
//                 0.5193143269577769
//             ],
//             [
//                 0.53,
//                 0.5193143269577769
//             ],
//             [
//                 0.53,
//                 0.5166631792228639
//             ],
//             [
//                 0.5289457123531499,
//                 0.5141179036871958
//             ],
//             [
//                 0.5270710678118655,
//                 0.5122432591459114
//             ],
//             [
//                 0.5251964232705811,
//                 0.510368614604627
//             ],
//             [
//                 0.5226511477349131,
//                 0.5093143269577769
//             ],
//             [
//                 0.52,
//                 0.5093143269577769
//             ],
//             [
//                 0.517348852265087,
//                 0.5093143269577769
//             ],
//             [
//                 0.5148035767294189,
//                 0.510368614604627
//             ],
//             [
//                 0.5129289321881345,
//                 0.5122432591459114
//             ],
//             [
//                 0.5110542876468501,
//                 0.5141179036871958
//             ],
//             [
//                 0.51,
//                 0.5166631792228639
//             ],
//             [
//                 0.51,
//                 0.5193143269577769
//             ]
//         ],
//         "data45": [
//             [
//                 0.54,
//                 0.5193143269577769
//             ],
//             [
//                 0.54,
//                 0.524616622427603
//             ],
//             [
//                 0.5378914247062997,
//                 0.5297071734989391
//             ],
//             [
//                 0.534142135623731,
//                 0.5334564625815079
//             ],
//             [
//                 0.5303928465411623,
//                 0.5372057516640766
//             ],
//             [
//                 0.5253022954698261,
//                 0.5393143269577769
//             ],
//             [
//                 0.52,
//                 0.5393143269577769
//             ],
//             [
//                 0.5146977045301739,
//                 0.5393143269577769
//             ],
//             [
//                 0.5096071534588378,
//                 0.5372057516640766
//             ],
//             [
//                 0.505857864376269,
//                 0.5334564625815079
//             ],
//             [
//                 0.5021085752937003,
//                 0.5297071734989391
//             ],
//             [
//                 0.5,
//                 0.524616622427603
//             ],
//             [
//                 0.5,
//                 0.5193143269577769
//             ],
//             [
//                 0.51,
//                 0.5193143269577769
//             ],
//             [
//                 0.51,
//                 0.52196547469269
//             ],
//             [
//                 0.5110542876468501,
//                 0.524510750228358
//             ],
//             [
//                 0.5129289321881345,
//                 0.5263853947696424
//             ],
//             [
//                 0.5148035767294189,
//                 0.5282600393109268
//             ],
//             [
//                 0.517348852265087,
//                 0.5293143269577769
//             ],
//             [
//                 0.52,
//                 0.5293143269577769
//             ],
//             [
//                 0.5226511477349131,
//                 0.5293143269577769
//             ],
//             [
//                 0.5251964232705811,
//                 0.5282600393109268
//             ],
//             [
//                 0.5270710678118655,
//                 0.5263853947696424
//             ],
//             [
//                 0.5289457123531499,
//                 0.524510750228358
//             ],
//             [
//                 0.53,
//                 0.52196547469269
//             ],
//             [
//                 0.53,
//                 0.5193143269577769
//             ]
//         ],
//         "data46": [
//             [
//                 0.6000000000000001,
//                 0.7053831874834262,
//                 0.5233130559094634,
//                 0.5051060427520672
//             ],
//             [
//                 0.6400000000000001,
//                 0.7053831874834262,
//                 0.5233130559094634,
//                 0.5051060427520672
//             ],
//             [
//                 0.6400000000000001,
//                 0.5233130559094634,
//                 0.5051060427520672,
//                 0.09999999999999998
//             ],
//             [
//                 0.6000000000000001,
//                 0.5233130559094634,
//                 0.5051060427520672,
//                 0.09999999999999998
//             ]
//         ],
//         "data47": [
//             [
//                 0.6400000000000001,
//                 0.7053831874834262
//             ],
//             [
//                 0.6400000000000001,
//                 0.7106854829532523
//             ],
//             [
//                 0.6378914247062998,
//                 0.7157760340245884
//             ],
//             [
//                 0.6341421356237311,
//                 0.7195253231071572
//             ],
//             [
//                 0.6303928465411623,
//                 0.7232746121897259
//             ],
//             [
//                 0.6253022954698262,
//                 0.7253831874834262
//             ],
//             [
//                 0.6200000000000001,
//                 0.7253831874834262
//             ],
//             [
//                 0.614697704530174,
//                 0.7253831874834262
//             ],
//             [
//                 0.6096071534588379,
//                 0.7232746121897259
//             ],
//             [
//                 0.6058578643762691,
//                 0.7195253231071572
//             ],
//             [
//                 0.6021085752937004,
//                 0.7157760340245884
//             ],
//             [
//                 0.6000000000000001,
//                 0.7106854829532523
//             ],
//             [
//                 0.6000000000000001,
//                 0.7053831874834262
//             ],
//             [
//                 0.60001,
//                 0.7053831874834262
//             ],
//             [
//                 0.60001,
//                 0.7106828318055174
//             ],
//             [
//                 0.6021175210060535,
//                 0.7157708376013179
//             ],
//             [
//                 0.605864935444081,
//                 0.7195182520393453
//             ],
//             [
//                 0.6096123498821084,
//                 0.7232656664773728
//             ],
//             [
//                 0.6147003556779089,
//                 0.7253731874834263
//             ],
//             [
//                 0.6200000000000001,
//                 0.7253731874834263
//             ],
//             [
//                 0.6252996443220913,
//                 0.7253731874834263
//             ],
//             [
//                 0.6303876501178918,
//                 0.7232656664773728
//             ],
//             [
//                 0.6341350645559192,
//                 0.7195182520393453
//             ],
//             [
//                 0.6378824789939467,
//                 0.7157708376013179
//             ],
//             [
//                 0.6399900000000002,
//                 0.7106828318055174
//             ],
//             [
//                 0.6399900000000002,
//                 0.7053831874834262
//             ]
//         ],
//         "data48": [
//             [
//                 0.6000000000000001,
//                 0.5202093107181522
//             ],
//             [
//                 0.6000000000000001,
//                 0.5149070152483262
//             ],
//             [
//                 0.6021085752937004,
//                 0.50981646417699
//             ],
//             [
//                 0.6058578643762691,
//                 0.5060671750944212
//             ],
//             [
//                 0.6096071534588379,
//                 0.5023178860118526
//             ],
//             [
//                 0.614697704530174,
//                 0.5002093107181522
//             ],
//             [
//                 0.6200000000000001,
//                 0.5002093107181522
//             ],
//             [
//                 0.6253022954698262,
//                 0.5002093107181522
//             ],
//             [
//                 0.6303928465411623,
//                 0.5023178860118526
//             ],
//             [
//                 0.6341421356237311,
//                 0.5060671750944212
//             ],
//             [
//                 0.6378914247062998,
//                 0.50981646417699
//             ],
//             [
//                 0.6400000000000001,
//                 0.5149070152483262
//             ],
//             [
//                 0.6400000000000001,
//                 0.5202093107181522
//             ],
//             [
//                 0.6300000000000001,
//                 0.5202093107181522
//             ],
//             [
//                 0.6300000000000001,
//                 0.5175581629832392
//             ],
//             [
//                 0.62894571235315,
//                 0.5150128874475711
//             ],
//             [
//                 0.6270710678118656,
//                 0.5131382429062867
//             ],
//             [
//                 0.6251964232705812,
//                 0.5112635983650023
//             ],
//             [
//                 0.6226511477349131,
//                 0.5102093107181522
//             ],
//             [
//                 0.6200000000000001,
//                 0.5102093107181522
//             ],
//             [
//                 0.6173488522650871,
//                 0.5102093107181522
//             ],
//             [
//                 0.614803576729419,
//                 0.5112635983650023
//             ],
//             [
//                 0.6129289321881346,
//                 0.5131382429062867
//             ],
//             [
//                 0.6110542876468502,
//                 0.5150128874475711
//             ],
//             [
//                 0.6100000000000001,
//                 0.5175581629832392
//             ],
//             [
//                 0.6100000000000001,
//                 0.5202093107181522
//             ]
//         ],
//         "data49": [
//             [
//                 0.6400000000000001,
//                 0.5202093107181522
//             ],
//             [
//                 0.6400000000000001,
//                 0.5255116061879783
//             ],
//             [
//                 0.6378914247062998,
//                 0.5306021572593145
//             ],
//             [
//                 0.6341421356237311,
//                 0.5343514463418833
//             ],
//             [
//                 0.6303928465411623,
//                 0.5381007354244519
//             ],
//             [
//                 0.6253022954698262,
//                 0.5402093107181523
//             ],
//             [
//                 0.6200000000000001,
//                 0.5402093107181523
//             ],
//             [
//                 0.614697704530174,
//                 0.5402093107181523
//             ],
//             [
//                 0.6096071534588379,
//                 0.5381007354244519
//             ],
//             [
//                 0.6058578643762691,
//                 0.5343514463418833
//             ],
//             [
//                 0.6021085752937004,
//                 0.5306021572593145
//             ],
//             [
//                 0.6000000000000001,
//                 0.5255116061879783
//             ],
//             [
//                 0.6000000000000001,
//                 0.5202093107181522
//             ],
//             [
//                 0.6100000000000001,
//                 0.5202093107181522
//             ],
//             [
//                 0.6100000000000001,
//                 0.5228604584530653
//             ],
//             [
//                 0.6110542876468502,
//                 0.5254057339887334
//             ],
//             [
//                 0.6129289321881346,
//                 0.5272803785300177
//             ],
//             [
//                 0.614803576729419,
//                 0.5291550230713021
//             ],
//             [
//                 0.6173488522650871,
//                 0.5302093107181522
//             ],
//             [
//                 0.6200000000000001,
//                 0.5302093107181522
//             ],
//             [
//                 0.6226511477349131,
//                 0.5302093107181522
//             ],
//             [
//                 0.6251964232705812,
//                 0.5291550230713021
//             ],
//             [
//                 0.6270710678118656,
//                 0.5272803785300177
//             ],
//             [
//                 0.62894571235315,
//                 0.5254057339887334
//             ],
//             [
//                 0.6300000000000001,
//                 0.5228604584530653
//             ],
//             [
//                 0.6300000000000001,
//                 0.5202093107181522
//             ]
//         ],
//         "data50": [
//             [
//                 0.7000000000000001,
//                 0.7333863696632194,
//                 0.5501678652769829,
//                 0.5318460148383592
//             ],
//             [
//                 0.7400000000000001,
//                 0.7333863696632194,
//                 0.5501678652769829,
//                 0.5318460148383592
//             ],
//             [
//                 0.7400000000000001,
//                 0.5501678652769829,
//                 0.5318460148383592,
//                 0.09999999999999998
//             ],
//             [
//                 0.7000000000000001,
//                 0.5501678652769829,
//                 0.5318460148383592,
//                 0.09999999999999998
//             ]
//         ],
//         "data51": [
//             [
//                 0.7400000000000001,
//                 0.7333863696632194
//             ],
//             [
//                 0.7400000000000001,
//                 0.7386886651330454
//             ],
//             [
//                 0.7378914247062998,
//                 0.7437792162043816
//             ],
//             [
//                 0.7341421356237311,
//                 0.7475285052869504
//             ],
//             [
//                 0.7303928465411623,
//                 0.751277794369519
//             ],
//             [
//                 0.7253022954698262,
//                 0.7533863696632194
//             ],
//             [
//                 0.7200000000000001,
//                 0.7533863696632194
//             ],
//             [
//                 0.714697704530174,
//                 0.7533863696632194
//             ],
//             [
//                 0.7096071534588378,
//                 0.751277794369519
//             ],
//             [
//                 0.7058578643762691,
//                 0.7475285052869504
//             ],
//             [
//                 0.7021085752937004,
//                 0.7437792162043816
//             ],
//             [
//                 0.7000000000000001,
//                 0.7386886651330454
//             ],
//             [
//                 0.7000000000000001,
//                 0.7333863696632194
//             ],
//             [
//                 0.70001,
//                 0.7333863696632194
//             ],
//             [
//                 0.70001,
//                 0.7386860139853105
//             ],
//             [
//                 0.7021175210060535,
//                 0.743774019781111
//             ],
//             [
//                 0.705864935444081,
//                 0.7475214342191384
//             ],
//             [
//                 0.7096123498821084,
//                 0.7512688486571659
//             ],
//             [
//                 0.7147003556779089,
//                 0.7533763696632194
//             ],
//             [
//                 0.7200000000000001,
//                 0.7533763696632194
//             ],
//             [
//                 0.7252996443220913,
//                 0.7533763696632194
//             ],
//             [
//                 0.7303876501178918,
//                 0.7512688486571659
//             ],
//             [
//                 0.7341350645559191,
//                 0.7475214342191384
//             ],
//             [
//                 0.7378824789939467,
//                 0.743774019781111
//             ],
//             [
//                 0.7399900000000001,
//                 0.7386860139853105
//             ],
//             [
//                 0.7399900000000001,
//                 0.7333863696632194
//             ]
//         ],
//         "data52": [
//             [
//                 0.7000000000000001,
//                 0.5497437748105377
//             ],
//             [
//                 0.7000000000000001,
//                 0.5444414793407116
//             ],
//             [
//                 0.7021085752937004,
//                 0.5393509282693755
//             ],
//             [
//                 0.7058578643762691,
//                 0.5356016391868067
//             ],
//             [
//                 0.7096071534588378,
//                 0.531852350104238
//             ],
//             [
//                 0.714697704530174,
//                 0.5297437748105377
//             ],
//             [
//                 0.7200000000000001,
//                 0.5297437748105377
//             ],
//             [
//                 0.7253022954698262,
//                 0.5297437748105377
//             ],
//             [
//                 0.7303928465411623,
//                 0.531852350104238
//             ],
//             [
//                 0.7341421356237311,
//                 0.5356016391868067
//             ],
//             [
//                 0.7378914247062998,
//                 0.5393509282693755
//             ],
//             [
//                 0.7400000000000001,
//                 0.5444414793407116
//             ],
//             [
//                 0.7400000000000001,
//                 0.5497437748105377
//             ],
//             [
//                 0.7300000000000001,
//                 0.5497437748105377
//             ],
//             [
//                 0.7300000000000001,
//                 0.5470926270756247
//             ],
//             [
//                 0.72894571235315,
//                 0.5445473515399566
//             ],
//             [
//                 0.7270710678118656,
//                 0.5426727069986722
//             ],
//             [
//                 0.7251964232705812,
//                 0.5407980624573878
//             ],
//             [
//                 0.7226511477349131,
//                 0.5397437748105377
//             ],
//             [
//                 0.7200000000000001,
//                 0.5397437748105377
//             ],
//             [
//                 0.717348852265087,
//                 0.5397437748105377
//             ],
//             [
//                 0.714803576729419,
//                 0.5407980624573878
//             ],
//             [
//                 0.7129289321881346,
//                 0.5426727069986722
//             ],
//             [
//                 0.7110542876468502,
//                 0.5445473515399566
//             ],
//             [
//                 0.7100000000000001,
//                 0.5470926270756247
//             ],
//             [
//                 0.7100000000000001,
//                 0.5497437748105377
//             ]
//         ],
//         "data53": [
//             [
//                 0.7400000000000001,
//                 0.5497437748105377
//             ],
//             [
//                 0.7400000000000001,
//                 0.5550460702803638
//             ],
//             [
//                 0.7378914247062998,
//                 0.5601366213517
//             ],
//             [
//                 0.7341421356237311,
//                 0.5638859104342687
//             ],
//             [
//                 0.7303928465411623,
//                 0.5676351995168374
//             ],
//             [
//                 0.7253022954698262,
//                 0.5697437748105377
//             ],
//             [
//                 0.7200000000000001,
//                 0.5697437748105377
//             ],
//             [
//                 0.714697704530174,
//                 0.5697437748105377
//             ],
//             [
//                 0.7096071534588378,
//                 0.5676351995168374
//             ],
//             [
//                 0.7058578643762691,
//                 0.5638859104342687
//             ],
//             [
//                 0.7021085752937004,
//                 0.5601366213517
//             ],
//             [
//                 0.7000000000000001,
//                 0.5550460702803638
//             ],
//             [
//                 0.7000000000000001,
//                 0.5497437748105377
//             ],
//             [
//                 0.7100000000000001,
//                 0.5497437748105377
//             ],
//             [
//                 0.7100000000000001,
//                 0.5523949225454508
//             ],
//             [
//                 0.7110542876468502,
//                 0.5549401980811188
//             ],
//             [
//                 0.7129289321881346,
//                 0.5568148426224032
//             ],
//             [
//                 0.714803576729419,
//                 0.5586894871636876
//             ],
//             [
//                 0.717348852265087,
//                 0.5597437748105377
//             ],
//             [
//                 0.7200000000000001,
//                 0.5597437748105377
//             ],
//             [
//                 0.7226511477349131,
//                 0.5597437748105377
//             ],
//             [
//                 0.7251964232705812,
//                 0.5586894871636876
//             ],
//             [
//                 0.7270710678118656,
//                 0.5568148426224032
//             ],
//             [
//                 0.72894571235315,
//                 0.5549401980811188
//             ],
//             [
//                 0.7300000000000001,
//                 0.5523949225454508
//             ],
//             [
//                 0.7300000000000001,
//                 0.5497437748105377
//             ]
//         ],
//         "data54": [
//             [
//                 0.8,
//                 0.5566693184831609,
//                 0.38263375503683433,
//                 0.3652301986922017
//             ],
//             [
//                 0.8400000000000001,
//                 0.5566693184831609,
//                 0.38263375503683433,
//                 0.3652301986922017
//             ],
//             [
//                 0.8400000000000001,
//                 0.38263375503683433,
//                 0.3652301986922017,
//                 0.09999999999999998
//             ],
//             [
//                 0.8,
//                 0.38263375503683433,
//                 0.3652301986922017,
//                 0.09999999999999998
//             ]
//         ],
//         "data55": [
//             [
//                 0.8400000000000001,
//                 0.5566693184831609
//             ],
//             [
//                 0.8400000000000001,
//                 0.561971613952987
//             ],
//             [
//                 0.8378914247062997,
//                 0.5670621650243232
//             ],
//             [
//                 0.8341421356237311,
//                 0.5708114541068919
//             ],
//             [
//                 0.8303928465411623,
//                 0.5745607431894606
//             ],
//             [
//                 0.8253022954698261,
//                 0.5766693184831609
//             ],
//             [
//                 0.8200000000000001,
//                 0.5766693184831609
//             ],
//             [
//                 0.814697704530174,
//                 0.5766693184831609
//             ],
//             [
//                 0.8096071534588378,
//                 0.5745607431894606
//             ],
//             [
//                 0.805857864376269,
//                 0.5708114541068919
//             ],
//             [
//                 0.8021085752937004,
//                 0.5670621650243232
//             ],
//             [
//                 0.8,
//                 0.561971613952987
//             ],
//             [
//                 0.8,
//                 0.5566693184831609
//             ],
//             [
//                 0.80001,
//                 0.5566693184831609
//             ],
//             [
//                 0.80001,
//                 0.5619689628052521
//             ],
//             [
//                 0.8021175210060535,
//                 0.5670569686010526
//             ],
//             [
//                 0.805864935444081,
//                 0.57080438303908
//             ],
//             [
//                 0.8096123498821084,
//                 0.5745517974771075
//             ],
//             [
//                 0.8147003556779089,
//                 0.576659318483161
//             ],
//             [
//                 0.8200000000000001,
//                 0.576659318483161
//             ],
//             [
//                 0.8252996443220912,
//                 0.576659318483161
//             ],
//             [
//                 0.8303876501178917,
//                 0.5745517974771075
//             ],
//             [
//                 0.8341350645559191,
//                 0.57080438303908
//             ],
//             [
//                 0.8378824789939466,
//                 0.5670569686010526
//             ],
//             [
//                 0.8399900000000001,
//                 0.5619689628052521
//             ],
//             [
//                 0.8399900000000001,
//                 0.5566693184831609
//             ]
//         ],
//         "data56": [
//             [
//                 0.8,
//                 0.36336340671237816
//             ],
//             [
//                 0.8,
//                 0.35806111124255213
//             ],
//             [
//                 0.8021085752937004,
//                 0.3529705601712159
//             ],
//             [
//                 0.805857864376269,
//                 0.3492212710886472
//             ],
//             [
//                 0.8096071534588378,
//                 0.3454719820060785
//             ],
//             [
//                 0.814697704530174,
//                 0.34336340671237814
//             ],
//             [
//                 0.8200000000000001,
//                 0.34336340671237814
//             ],
//             [
//                 0.8253022954698261,
//                 0.34336340671237814
//             ],
//             [
//                 0.8303928465411623,
//                 0.3454719820060785
//             ],
//             [
//                 0.8341421356237311,
//                 0.3492212710886472
//             ],
//             [
//                 0.8378914247062997,
//                 0.3529705601712159
//             ],
//             [
//                 0.8400000000000001,
//                 0.3580611112425521
//             ],
//             [
//                 0.8400000000000001,
//                 0.36336340671237816
//             ],
//             [
//                 0.8300000000000001,
//                 0.36336340671237816
//             ],
//             [
//                 0.8300000000000001,
//                 0.3607122589774651
//             ],
//             [
//                 0.82894571235315,
//                 0.35816698344179704
//             ],
//             [
//                 0.8270710678118656,
//                 0.35629233890051265
//             ],
//             [
//                 0.8251964232705812,
//                 0.3544176943592283
//             ],
//             [
//                 0.8226511477349131,
//                 0.35336340671237815
//             ],
//             [
//                 0.8200000000000001,
//                 0.35336340671237815
//             ],
//             [
//                 0.817348852265087,
//                 0.35336340671237815
//             ],
//             [
//                 0.8148035767294189,
//                 0.3544176943592283
//             ],
//             [
//                 0.8129289321881346,
//                 0.35629233890051265
//             ],
//             [
//                 0.8110542876468502,
//                 0.35816698344179704
//             ],
//             [
//                 0.81,
//                 0.3607122589774651
//             ],
//             [
//                 0.81,
//                 0.36336340671237816
//             ]
//         ],
//         "data57": [
//             [
//                 0.8400000000000001,
//                 0.36336340671237816
//             ],
//             [
//                 0.8400000000000001,
//                 0.36866570218220424
//             ],
//             [
//                 0.8378914247062997,
//                 0.3737562532535404
//             ],
//             [
//                 0.8341421356237311,
//                 0.3775055423361091
//             ],
//             [
//                 0.8303928465411623,
//                 0.38125483141867783
//             ],
//             [
//                 0.8253022954698261,
//                 0.3833634067123782
//             ],
//             [
//                 0.8200000000000001,
//                 0.3833634067123782
//             ],
//             [
//                 0.814697704530174,
//                 0.3833634067123782
//             ],
//             [
//                 0.8096071534588378,
//                 0.38125483141867783
//             ],
//             [
//                 0.805857864376269,
//                 0.3775055423361091
//             ],
//             [
//                 0.8021085752937004,
//                 0.3737562532535404
//             ],
//             [
//                 0.8,
//                 0.36866570218220424
//             ],
//             [
//                 0.8,
//                 0.36336340671237816
//             ],
//             [
//                 0.81,
//                 0.36336340671237816
//             ],
//             [
//                 0.81,
//                 0.3660145544472912
//             ],
//             [
//                 0.8110542876468502,
//                 0.3685598299829593
//             ],
//             [
//                 0.8129289321881346,
//                 0.37043447452424366
//             ],
//             [
//                 0.8148035767294189,
//                 0.372309119065528
//             ],
//             [
//                 0.817348852265087,
//                 0.37336340671237817
//             ],
//             [
//                 0.8200000000000001,
//                 0.37336340671237817
//             ],
//             [
//                 0.8226511477349131,
//                 0.37336340671237817
//             ],
//             [
//                 0.8251964232705812,
//                 0.372309119065528
//             ],
//             [
//                 0.8270710678118656,
//                 0.37043447452424366
//             ],
//             [
//                 0.82894571235315,
//                 0.3685598299829593
//             ],
//             [
//                 0.8300000000000001,
//                 0.3660145544472912
//             ],
//             [
//                 0.8300000000000001,
//                 0.36336340671237816
//             ]
//         ],
//         "data58": [
//             [
//                 0.9,
//                 0.7085653672765845,
//                 0.5263601674931759,
//                 0.5081396475148351
//             ],
//             [
//                 0.9400000000000001,
//                 0.7085653672765845,
//                 0.5263601674931759,
//                 0.5081396475148351
//             ],
//             [
//                 0.9400000000000001,
//                 0.5263601674931759,
//                 0.5081396475148351,
//                 0.09999999999999998
//             ],
//             [
//                 0.9,
//                 0.5263601674931759,
//                 0.5081396475148351,
//                 0.09999999999999998
//             ]
//         ],
//         "data59": [
//             [
//                 0.9400000000000001,
//                 0.7085653672765845
//             ],
//             [
//                 0.9400000000000001,
//                 0.7138676627464106
//             ],
//             [
//                 0.9378914247062997,
//                 0.7189582138177467
//             ],
//             [
//                 0.934142135623731,
//                 0.7227075029003155
//             ],
//             [
//                 0.9303928465411623,
//                 0.7264567919828842
//             ],
//             [
//                 0.9253022954698261,
//                 0.7285653672765845
//             ],
//             [
//                 0.92,
//                 0.7285653672765845
//             ],
//             [
//                 0.914697704530174,
//                 0.7285653672765845
//             ],
//             [
//                 0.9096071534588378,
//                 0.7264567919828842
//             ],
//             [
//                 0.905857864376269,
//                 0.7227075029003155
//             ],
//             [
//                 0.9021085752937004,
//                 0.7189582138177467
//             ],
//             [
//                 0.9,
//                 0.7138676627464106
//             ],
//             [
//                 0.9,
//                 0.7085653672765845
//             ],
//             [
//                 0.90001,
//                 0.7085653672765845
//             ],
//             [
//                 0.90001,
//                 0.7138650115986757
//             ],
//             [
//                 0.9021175210060535,
//                 0.7189530173944761
//             ],
//             [
//                 0.905864935444081,
//                 0.7227004318325035
//             ],
//             [
//                 0.9096123498821084,
//                 0.726447846270531
//             ],
//             [
//                 0.9147003556779089,
//                 0.7285553672765845
//             ],
//             [
//                 0.92,
//                 0.7285553672765845
//             ],
//             [
//                 0.9252996443220912,
//                 0.7285553672765845
//             ],
//             [
//                 0.9303876501178917,
//                 0.726447846270531
//             ],
//             [
//                 0.9341350645559191,
//                 0.7227004318325035
//             ],
//             [
//                 0.9378824789939466,
//                 0.7189530173944761
//             ],
//             [
//                 0.9399900000000001,
//                 0.7138650115986757
//             ],
//             [
//                 0.9399900000000001,
//                 0.7085653672765845
//             ]
//         ],
//         "data60": [
//             [
//                 0.9,
//                 0.5235654998195598
//             ],
//             [
//                 0.9,
//                 0.5182632043497337
//             ],
//             [
//                 0.9021085752937004,
//                 0.5131726532783976
//             ],
//             [
//                 0.905857864376269,
//                 0.5094233641958288
//             ],
//             [
//                 0.9096071534588378,
//                 0.5056740751132601
//             ],
//             [
//                 0.914697704530174,
//                 0.5035654998195598
//             ],
//             [
//                 0.92,
//                 0.5035654998195598
//             ],
//             [
//                 0.9253022954698261,
//                 0.5035654998195598
//             ],
//             [
//                 0.9303928465411623,
//                 0.5056740751132601
//             ],
//             [
//                 0.934142135623731,
//                 0.5094233641958288
//             ],
//             [
//                 0.9378914247062997,
//                 0.5131726532783976
//             ],
//             [
//                 0.9400000000000001,
//                 0.5182632043497337
//             ],
//             [
//                 0.9400000000000001,
//                 0.5235654998195598
//             ],
//             [
//                 0.93,
//                 0.5235654998195598
//             ],
//             [
//                 0.93,
//                 0.5209143520846468
//             ],
//             [
//                 0.9289457123531499,
//                 0.5183690765489787
//             ],
//             [
//                 0.9270710678118655,
//                 0.5164944320076943
//             ],
//             [
//                 0.9251964232705812,
//                 0.5146197874664099
//             ],
//             [
//                 0.9226511477349131,
//                 0.5135654998195598
//             ],
//             [
//                 0.92,
//                 0.5135654998195598
//             ],
//             [
//                 0.917348852265087,
//                 0.5135654998195598
//             ],
//             [
//                 0.9148035767294189,
//                 0.5146197874664099
//             ],
//             [
//                 0.9129289321881345,
//                 0.5164944320076943
//             ],
//             [
//                 0.9110542876468501,
//                 0.5183690765489787
//             ],
//             [
//                 0.91,
//                 0.5209143520846468
//             ],
//             [
//                 0.91,
//                 0.5235654998195598
//             ]
//         ],
//         "data61": [
//             [
//                 0.9400000000000001,
//                 0.5235654998195598
//             ],
//             [
//                 0.9400000000000001,
//                 0.5288677952893859
//             ],
//             [
//                 0.9378914247062997,
//                 0.533958346360722
//             ],
//             [
//                 0.934142135623731,
//                 0.5377076354432908
//             ],
//             [
//                 0.9303928465411623,
//                 0.5414569245258595
//             ],
//             [
//                 0.9253022954698261,
//                 0.5435654998195598
//             ],
//             [
//                 0.92,
//                 0.5435654998195598
//             ],
//             [
//                 0.914697704530174,
//                 0.5435654998195598
//             ],
//             [
//                 0.9096071534588378,
//                 0.5414569245258595
//             ],
//             [
//                 0.905857864376269,
//                 0.5377076354432908
//             ],
//             [
//                 0.9021085752937004,
//                 0.533958346360722
//             ],
//             [
//                 0.9,
//                 0.5288677952893859
//             ],
//             [
//                 0.9,
//                 0.5235654998195598
//             ],
//             [
//                 0.91,
//                 0.5235654998195598
//             ],
//             [
//                 0.91,
//                 0.5262166475544728
//             ],
//             [
//                 0.9110542876468501,
//                 0.5287619230901409
//             ],
//             [
//                 0.9129289321881345,
//                 0.5306365676314253
//             ],
//             [
//                 0.9148035767294189,
//                 0.5325112121727097
//             ],
//             [
//                 0.917348852265087,
//                 0.5335654998195598
//             ],
//             [
//                 0.92,
//                 0.5335654998195598
//             ],
//             [
//                 0.9226511477349131,
//                 0.5335654998195598
//             ],
//             [
//                 0.9251964232705812,
//                 0.5325112121727097
//             ],
//             [
//                 0.9270710678118655,
//                 0.5306365676314253
//             ],
//             [
//                 0.9289457123531499,
//                 0.5287619230901409
//             ],
//             [
//                 0.93,
//                 0.5262166475544728
//             ],
//             [
//                 0.93,
//                 0.5235654998195598
//             ]
//         ],
//         "data62": [
//             [
//                 1.0,
//                 0.6623176876160171,
//                 0.48220311759166823,
//                 0.46419166058923333
//             ],
//             [
//                 1.04,
//                 0.6623176876160171,
//                 0.48220311759166823,
//                 0.46419166058923333
//             ],
//             [
//                 1.04,
//                 0.48220311759166823,
//                 0.46419166058923333,
//                 0.09999999999999998
//             ],
//             [
//                 1.0,
//                 0.48220311759166823,
//                 0.46419166058923333,
//                 0.09999999999999998
//             ]
//         ],
//         "data63": [
//             [
//                 1.04,
//                 0.6623176876160171
//             ],
//             [
//                 1.04,
//                 0.6676199830858431
//             ],
//             [
//                 1.0378914247062998,
//                 0.6727105341571793
//             ],
//             [
//                 1.034142135623731,
//                 0.6764598232397481
//             ],
//             [
//                 1.0303928465411623,
//                 0.6802091123223167
//             ],
//             [
//                 1.025302295469826,
//                 0.6823176876160171
//             ],
//             [
//                 1.02,
//                 0.6823176876160171
//             ],
//             [
//                 1.014697704530174,
//                 0.6823176876160171
//             ],
//             [
//                 1.0096071534588378,
//                 0.6802091123223167
//             ],
//             [
//                 1.005857864376269,
//                 0.6764598232397481
//             ],
//             [
//                 1.0021085752937002,
//                 0.6727105341571793
//             ],
//             [
//                 1.0,
//                 0.6676199830858431
//             ],
//             [
//                 1.0,
//                 0.6623176876160171
//             ],
//             [
//                 1.00001,
//                 0.6623176876160171
//             ],
//             [
//                 1.00001,
//                 0.6676173319381082
//             ],
//             [
//                 1.0021175210060536,
//                 0.6727053377339087
//             ],
//             [
//                 1.005864935444081,
//                 0.6764527521719361
//             ],
//             [
//                 1.0096123498821084,
//                 0.6802001666099636
//             ],
//             [
//                 1.0147003556779088,
//                 0.6823076876160171
//             ],
//             [
//                 1.02,
//                 0.6823076876160171
//             ],
//             [
//                 1.0252996443220912,
//                 0.6823076876160171
//             ],
//             [
//                 1.0303876501178917,
//                 0.6802001666099636
//             ],
//             [
//                 1.034135064555919,
//                 0.6764527521719361
//             ],
//             [
//                 1.0378824789939465,
//                 0.6727053377339087
//             ],
//             [
//                 1.03999,
//                 0.6676173319381082
//             ],
//             [
//                 1.03999,
//                 0.6623176876160171
//             ]
//         ],
//         "data64": [
//             [
//                 1.0,
//                 0.474788884879105
//             ],
//             [
//                 1.0,
//                 0.4694865894092789
//             ],
//             [
//                 1.0021085752937002,
//                 0.46439603833794274
//             ],
//             [
//                 1.005857864376269,
//                 0.460646749255374
//             ],
//             [
//                 1.0096071534588378,
//                 0.4568974601728053
//             ],
//             [
//                 1.014697704530174,
//                 0.45478888487910496
//             ],
//             [
//                 1.02,
//                 0.45478888487910496
//             ],
//             [
//                 1.025302295469826,
//                 0.45478888487910496
//             ],
//             [
//                 1.0303928465411623,
//                 0.4568974601728053
//             ],
//             [
//                 1.034142135623731,
//                 0.460646749255374
//             ],
//             [
//                 1.0378914247062996,
//                 0.46439603833794274
//             ],
//             [
//                 1.04,
//                 0.4694865894092789
//             ],
//             [
//                 1.04,
//                 0.474788884879105
//             ],
//             [
//                 1.03,
//                 0.474788884879105
//             ],
//             [
//                 1.03,
//                 0.47213773714419194
//             ],
//             [
//                 1.0289457123531498,
//                 0.46959246160852386
//             ],
//             [
//                 1.0270710678118655,
//                 0.46771781706723947
//             ],
//             [
//                 1.0251964232705812,
//                 0.46584317252595514
//             ],
//             [
//                 1.022651147734913,
//                 0.46478888487910497
//             ],
//             [
//                 1.02,
//                 0.46478888487910497
//             ],
//             [
//                 1.017348852265087,
//                 0.46478888487910497
//             ],
//             [
//                 1.0148035767294188,
//                 0.46584317252595514
//             ],
//             [
//                 1.0129289321881345,
//                 0.46771781706723947
//             ],
//             [
//                 1.0110542876468502,
//                 0.46959246160852386
//             ],
//             [
//                 1.01,
//                 0.47213773714419194
//             ],
//             [
//                 1.01,
//                 0.474788884879105
//             ]
//         ],
//         "data65": [
//             [
//                 1.04,
//                 0.474788884879105
//             ],
//             [
//                 1.04,
//                 0.48009118034893106
//             ],
//             [
//                 1.0378914247062998,
//                 0.4851817314202672
//             ],
//             [
//                 1.034142135623731,
//                 0.48893102050283593
//             ],
//             [
//                 1.0303928465411623,
//                 0.49268030958540465
//             ],
//             [
//                 1.025302295469826,
//                 0.494788884879105
//             ],
//             [
//                 1.02,
//                 0.494788884879105
//             ],
//             [
//                 1.014697704530174,
//                 0.494788884879105
//             ],
//             [
//                 1.0096071534588378,
//                 0.49268030958540465
//             ],
//             [
//                 1.005857864376269,
//                 0.48893102050283593
//             ],
//             [
//                 1.0021085752937002,
//                 0.4851817314202672
//             ],
//             [
//                 1.0,
//                 0.48009118034893106
//             ],
//             [
//                 1.0,
//                 0.474788884879105
//             ],
//             [
//                 1.01,
//                 0.474788884879105
//             ],
//             [
//                 1.01,
//                 0.477440032614018
//             ],
//             [
//                 1.0110542876468502,
//                 0.4799853081496861
//             ],
//             [
//                 1.0129289321881345,
//                 0.4818599526909705
//             ],
//             [
//                 1.0148035767294188,
//                 0.4837345972322548
//             ],
//             [
//                 1.017348852265087,
//                 0.484788884879105
//             ],
//             [
//                 1.02,
//                 0.484788884879105
//             ],
//             [
//                 1.022651147734913,
//                 0.484788884879105
//             ],
//             [
//                 1.0251964232705812,
//                 0.4837345972322548
//             ],
//             [
//                 1.0270710678118655,
//                 0.4818599526909705
//             ],
//             [
//                 1.0289457123531498,
//                 0.4799853081496861
//             ],
//             [
//                 1.03,
//                 0.477440032614018
//             ],
//             [
//                 1.03,
//                 0.474788884879105
//             ]
//         ],
//         "data66": [
//             [
//                 1.1,
//                 0.5984619464333069,
//                 0.421765049434616,
//                 0.4040953597347469,
//                 0.3864256700348778,
//                 0.35108629063513963,
//                 0.31574691123540144,
//                 0.20972877303618692
//             ],
//             [
//                 1.1400000000000001,
//                 0.5984619464333069,
//                 0.421765049434616,
//                 0.4040953597347469,
//                 0.3864256700348778,
//                 0.35108629063513963,
//                 0.31574691123540144,
//                 0.20972877303618692
//             ],
//             [
//                 1.1400000000000001,
//                 0.421765049434616,
//                 0.4040953597347469,
//                 0.3864256700348778,
//                 0.35108629063513963,
//                 0.31574691123540144,
//                 0.20972877303618692,
//                 0.09999999999999991
//             ],
//             [
//                 1.1,
//                 0.421765049434616,
//                 0.4040953597347469,
//                 0.3864256700348778,
//                 0.35108629063513963,
//                 0.31574691123540144,
//                 0.20972877303618692,
//                 0.09999999999999991
//             ]
//         ],
//         "data67": [
//             [
//                 1.1400000000000001,
//                 0.5984619464333069
//             ],
//             [
//                 1.1400000000000001,
//                 0.6037642419031329
//             ],
//             [
//                 1.1378914247063,
//                 0.6088547929744691
//             ],
//             [
//                 1.1341421356237311,
//                 0.6126040820570379
//             ],
//             [
//                 1.1303928465411623,
//                 0.6163533711396065
//             ],
//             [
//                 1.1253022954698262,
//                 0.6184619464333069
//             ],
//             [
//                 1.12,
//                 0.6184619464333069
//             ],
//             [
//                 1.114697704530174,
//                 0.6184619464333069
//             ],
//             [
//                 1.1096071534588379,
//                 0.6163533711396065
//             ],
//             [
//                 1.105857864376269,
//                 0.6126040820570379
//             ],
//             [
//                 1.1021085752937003,
//                 0.6088547929744691
//             ],
//             [
//                 1.1,
//                 0.6037642419031329
//             ],
//             [
//                 1.1,
//                 0.5984619464333069
//             ],
//             [
//                 1.1000100000000002,
//                 0.5984619464333069
//             ],
//             [
//                 1.1000100000000002,
//                 0.603761590755398
//             ],
//             [
//                 1.1021175210060536,
//                 0.6088495965511985
//             ],
//             [
//                 1.105864935444081,
//                 0.6125970109892259
//             ],
//             [
//                 1.1096123498821084,
//                 0.6163444254272534
//             ],
//             [
//                 1.114700355677909,
//                 0.6184519464333069
//             ],
//             [
//                 1.12,
//                 0.6184519464333069
//             ],
//             [
//                 1.1252996443220913,
//                 0.6184519464333069
//             ],
//             [
//                 1.1303876501178918,
//                 0.6163444254272534
//             ],
//             [
//                 1.1341350645559192,
//                 0.6125970109892259
//             ],
//             [
//                 1.1378824789939466,
//                 0.6088495965511985
//             ],
//             [
//                 1.13999,
//                 0.603761590755398
//             ],
//             [
//                 1.13999,
//                 0.5984619464333069
//             ]
//         ],
//         "data68": [
//             [
//                 1.1,
//                 0.40744135691086253
//             ],
//             [
//                 1.1,
//                 0.4021390614410365
//             ],
//             [
//                 1.1021085752937003,
//                 0.3970485103697003
//             ],
//             [
//                 1.105857864376269,
//                 0.3932992212871316
//             ],
//             [
//                 1.1096071534588379,
//                 0.38954993220456285
//             ],
//             [
//                 1.114697704530174,
//                 0.3874413569108625
//             ],
//             [
//                 1.12,
//                 0.3874413569108625
//             ],
//             [
//                 1.1253022954698262,
//                 0.3874413569108625
//             ],
//             [
//                 1.1303928465411623,
//                 0.38954993220456285
//             ],
//             [
//                 1.1341421356237311,
//                 0.3932992212871316
//             ],
//             [
//                 1.1378914247062997,
//                 0.3970485103697003
//             ],
//             [
//                 1.1400000000000001,
//                 0.40213906144103645
//             ],
//             [
//                 1.1400000000000001,
//                 0.40744135691086253
//             ],
//             [
//                 1.1300000000000001,
//                 0.40744135691086253
//             ],
//             [
//                 1.1300000000000001,
//                 0.4047902091759495
//             ],
//             [
//                 1.1289457123531499,
//                 0.4022449336402814
//             ],
//             [
//                 1.1270710678118656,
//                 0.400370289098997
//             ],
//             [
//                 1.1251964232705813,
//                 0.3984956445577127
//             ],
//             [
//                 1.122651147734913,
//                 0.3974413569108625
//             ],
//             [
//                 1.12,
//                 0.3974413569108625
//             ],
//             [
//                 1.1173488522650872,
//                 0.3974413569108625
//             ],
//             [
//                 1.1148035767294189,
//                 0.3984956445577127
//             ],
//             [
//                 1.1129289321881346,
//                 0.400370289098997
//             ],
//             [
//                 1.1110542876468503,
//                 0.4022449336402814
//             ],
//             [
//                 1.11,
//                 0.4047902091759495
//             ],
//             [
//                 1.11,
//                 0.40744135691086253
//             ]
//         ],
//         "data69": [
//             [
//                 1.1400000000000001,
//                 0.40744135691086253
//             ],
//             [
//                 1.1400000000000001,
//                 0.4127436523806886
//             ],
//             [
//                 1.1378914247063,
//                 0.41783420345202477
//             ],
//             [
//                 1.1341421356237311,
//                 0.4215834925345935
//             ],
//             [
//                 1.1303928465411623,
//                 0.4253327816171622
//             ],
//             [
//                 1.1253022954698262,
//                 0.42744135691086255
//             ],
//             [
//                 1.12,
//                 0.42744135691086255
//             ],
//             [
//                 1.114697704530174,
//                 0.42744135691086255
//             ],
//             [
//                 1.1096071534588379,
//                 0.4253327816171622
//             ],
//             [
//                 1.105857864376269,
//                 0.4215834925345935
//             ],
//             [
//                 1.1021085752937003,
//                 0.41783420345202477
//             ],
//             [
//                 1.1,
//                 0.4127436523806886
//             ],
//             [
//                 1.1,
//                 0.40744135691086253
//             ],
//             [
//                 1.11,
//                 0.40744135691086253
//             ],
//             [
//                 1.11,
//                 0.41009250464577557
//             ],
//             [
//                 1.1110542876468503,
//                 0.41263778018144365
//             ],
//             [
//                 1.1129289321881346,
//                 0.41451242472272803
//             ],
//             [
//                 1.1148035767294189,
//                 0.41638706926401237
//             ],
//             [
//                 1.1173488522650872,
//                 0.41744135691086254
//             ],
//             [
//                 1.12,
//                 0.41744135691086254
//             ],
//             [
//                 1.122651147734913,
//                 0.41744135691086254
//             ],
//             [
//                 1.1251964232705813,
//                 0.41638706926401237
//             ],
//             [
//                 1.1270710678118656,
//                 0.41451242472272803
//             ],
//             [
//                 1.1289457123531499,
//                 0.41263778018144365
//             ],
//             [
//                 1.1300000000000001,
//                 0.41009250464577557
//             ],
//             [
//                 1.1300000000000001,
//                 0.40744135691086253
//             ]
//         ],
//         "data70": [
//             [
//                 1.2000000000000002,
//                 0.6478918058870327,
//                 0.46849042871380653,
//                 0.4505502909964839
//             ],
//             [
//                 1.2400000000000002,
//                 0.6478918058870327,
//                 0.46849042871380653,
//                 0.4505502909964839
//             ],
//             [
//                 1.2400000000000002,
//                 0.46849042871380653,
//                 0.4505502909964839,
//                 0.10000000000000003
//             ],
//             [
//                 1.2000000000000002,
//                 0.46849042871380653,
//                 0.4505502909964839,
//                 0.10000000000000003
//             ]
//         ],
//         "data71": [
//             [
//                 1.2400000000000002,
//                 0.6478918058870327
//             ],
//             [
//                 1.2400000000000002,
//                 0.6531941013568587
//             ],
//             [
//                 1.2378914247063,
//                 0.6582846524281949
//             ],
//             [
//                 1.2341421356237312,
//                 0.6620339415107637
//             ],
//             [
//                 1.2303928465411624,
//                 0.6657832305933323
//             ],
//             [
//                 1.2253022954698263,
//                 0.6678918058870327
//             ],
//             [
//                 1.2200000000000002,
//                 0.6678918058870327
//             ],
//             [
//                 1.2146977045301741,
//                 0.6678918058870327
//             ],
//             [
//                 1.209607153458838,
//                 0.6657832305933323
//             ],
//             [
//                 1.2058578643762692,
//                 0.6620339415107637
//             ],
//             [
//                 1.2021085752937004,
//                 0.6582846524281949
//             ],
//             [
//                 1.2000000000000002,
//                 0.6531941013568587
//             ],
//             [
//                 1.2000000000000002,
//                 0.6478918058870327
//             ],
//             [
//                 1.2000100000000002,
//                 0.6478918058870327
//             ],
//             [
//                 1.2000100000000002,
//                 0.6531914502091238
//             ],
//             [
//                 1.2021175210060537,
//                 0.6582794560049243
//             ],
//             [
//                 1.2058649354440811,
//                 0.6620268704429517
//             ],
//             [
//                 1.2096123498821085,
//                 0.6657742848809792
//             ],
//             [
//                 1.214700355677909,
//                 0.6678818058870327
//             ],
//             [
//                 1.2200000000000002,
//                 0.6678818058870327
//             ],
//             [
//                 1.2252996443220914,
//                 0.6678818058870327
//             ],
//             [
//                 1.2303876501178919,
//                 0.6657742848809792
//             ],
//             [
//                 1.2341350645559193,
//                 0.6620268704429517
//             ],
//             [
//                 1.2378824789939467,
//                 0.6582794560049243
//             ],
//             [
//                 1.2399900000000001,
//                 0.6531914502091238
//             ],
//             [
//                 1.2399900000000001,
//                 0.6478918058870327
//             ]
//         ],
//         "data72": [
//             [
//                 1.2000000000000002,
//                 0.45957416095272463
//             ],
//             [
//                 1.2000000000000002,
//                 0.45427186548289855
//             ],
//             [
//                 1.2021085752937004,
//                 0.4491813144115624
//             ],
//             [
//                 1.2058578643762692,
//                 0.4454320253289937
//             ],
//             [
//                 1.209607153458838,
//                 0.44168273624642496
//             ],
//             [
//                 1.2146977045301741,
//                 0.4395741609527246
//             ],
//             [
//                 1.2200000000000002,
//                 0.4395741609527246
//             ],
//             [
//                 1.2253022954698263,
//                 0.4395741609527246
//             ],
//             [
//                 1.2303928465411624,
//                 0.44168273624642496
//             ],
//             [
//                 1.2341421356237312,
//                 0.4454320253289937
//             ],
//             [
//                 1.2378914247062998,
//                 0.4491813144115624
//             ],
//             [
//                 1.2400000000000002,
//                 0.45427186548289855
//             ],
//             [
//                 1.2400000000000002,
//                 0.45957416095272463
//             ],
//             [
//                 1.2300000000000002,
//                 0.45957416095272463
//             ],
//             [
//                 1.2300000000000002,
//                 0.4569230132178116
//             ],
//             [
//                 1.22894571235315,
//                 0.4543777376821435
//             ],
//             [
//                 1.2270710678118657,
//                 0.4525030931408591
//             ],
//             [
//                 1.2251964232705814,
//                 0.4506284485995748
//             ],
//             [
//                 1.2226511477349131,
//                 0.4495741609527246
//             ],
//             [
//                 1.2200000000000002,
//                 0.4495741609527246
//             ],
//             [
//                 1.2173488522650873,
//                 0.4495741609527246
//             ],
//             [
//                 1.214803576729419,
//                 0.4506284485995748
//             ],
//             [
//                 1.2129289321881347,
//                 0.4525030931408591
//             ],
//             [
//                 1.2110542876468504,
//                 0.4543777376821435
//             ],
//             [
//                 1.2100000000000002,
//                 0.4569230132178116
//             ],
//             [
//                 1.2100000000000002,
//                 0.45957416095272463
//             ]
//         ],
//         "data73": [
//             [
//                 1.2400000000000002,
//                 0.45957416095272463
//             ],
//             [
//                 1.2400000000000002,
//                 0.4648764564225507
//             ],
//             [
//                 1.2378914247063,
//                 0.46996700749388687
//             ],
//             [
//                 1.2341421356237312,
//                 0.4737162965764556
//             ],
//             [
//                 1.2303928465411624,
//                 0.4774655856590243
//             ],
//             [
//                 1.2253022954698263,
//                 0.47957416095272465
//             ],
//             [
//                 1.2200000000000002,
//                 0.47957416095272465
//             ],
//             [
//                 1.2146977045301741,
//                 0.47957416095272465
//             ],
//             [
//                 1.209607153458838,
//                 0.4774655856590243
//             ],
//             [
//                 1.2058578643762692,
//                 0.4737162965764556
//             ],
//             [
//                 1.2021085752937004,
//                 0.46996700749388687
//             ],
//             [
//                 1.2000000000000002,
//                 0.4648764564225507
//             ],
//             [
//                 1.2000000000000002,
//                 0.45957416095272463
//             ],
//             [
//                 1.2100000000000002,
//                 0.45957416095272463
//             ],
//             [
//                 1.2100000000000002,
//                 0.46222530868763767
//             ],
//             [
//                 1.2110542876468504,
//                 0.46477058422330575
//             ],
//             [
//                 1.2129289321881347,
//                 0.46664522876459014
//             ],
//             [
//                 1.214803576729419,
//                 0.46851987330587447
//             ],
//             [
//                 1.2173488522650873,
//                 0.46957416095272464
//             ],
//             [
//                 1.2200000000000002,
//                 0.46957416095272464
//             ],
//             [
//                 1.2226511477349131,
//                 0.46957416095272464
//             ],
//             [
//                 1.2251964232705814,
//                 0.46851987330587447
//             ],
//             [
//                 1.2270710678118657,
//                 0.46664522876459014
//             ],
//             [
//                 1.22894571235315,
//                 0.46477058422330575
//             ],
//             [
//                 1.2300000000000002,
//                 0.46222530868763767
//             ],
//             [
//                 1.2300000000000002,
//                 0.45957416095272463
//             ]
//         ],
//         "data74": [
//             [
//                 1.3,
//                 0.7176876160169717,
//                 0.5351018589915588,
//                 0.5168432832890175
//             ],
//             [
//                 1.34,
//                 0.7176876160169717,
//                 0.5351018589915588,
//                 0.5168432832890175
//             ],
//             [
//                 1.34,
//                 0.5351018589915588,
//                 0.5168432832890175,
//                 0.09999999999999992
//             ],
//             [
//                 1.3,
//                 0.5351018589915588,
//                 0.5168432832890175,
//                 0.09999999999999992
//             ]
//         ],
//         "data75": [
//             [
//                 1.34,
//                 0.7176876160169717
//             ],
//             [
//                 1.34,
//                 0.7229899114867978
//             ],
//             [
//                 1.3378914247062998,
//                 0.728080462558134
//             ],
//             [
//                 1.334142135623731,
//                 0.7318297516407027
//             ],
//             [
//                 1.3303928465411623,
//                 0.7355790407232714
//             ],
//             [
//                 1.3253022954698261,
//                 0.7376876160169717
//             ],
//             [
//                 1.32,
//                 0.7376876160169717
//             ],
//             [
//                 1.314697704530174,
//                 0.7376876160169717
//             ],
//             [
//                 1.3096071534588378,
//                 0.7355790407232714
//             ],
//             [
//                 1.305857864376269,
//                 0.7318297516407027
//             ],
//             [
//                 1.3021085752937003,
//                 0.728080462558134
//             ],
//             [
//                 1.3,
//                 0.7229899114867978
//             ],
//             [
//                 1.3,
//                 0.7176876160169717
//             ],
//             [
//                 1.30001,
//                 0.7176876160169717
//             ],
//             [
//                 1.30001,
//                 0.7229872603390629
//             ],
//             [
//                 1.3021175210060536,
//                 0.7280752661348634
//             ],
//             [
//                 1.305864935444081,
//                 0.7318226805728908
//             ],
//             [
//                 1.3096123498821084,
//                 0.7355700950109183
//             ],
//             [
//                 1.3147003556779089,
//                 0.7376776160169718
//             ],
//             [
//                 1.32,
//                 0.7376776160169718
//             ],
//             [
//                 1.3252996443220912,
//                 0.7376776160169718
//             ],
//             [
//                 1.3303876501178917,
//                 0.7355700950109183
//             ],
//             [
//                 1.3341350645559191,
//                 0.7318226805728908
//             ],
//             [
//                 1.3378824789939465,
//                 0.7280752661348634
//             ],
//             [
//                 1.33999,
//                 0.7229872603390629
//             ],
//             [
//                 1.33999,
//                 0.7176876160169717
//             ]
//         ],
//         "data76": [
//             [
//                 1.3,
//                 0.5331865752435944
//             ],
//             [
//                 1.3,
//                 0.5278842797737683
//             ],
//             [
//                 1.3021085752937003,
//                 0.5227937287024321
//             ],
//             [
//                 1.305857864376269,
//                 0.5190444396198634
//             ],
//             [
//                 1.3096071534588378,
//                 0.5152951505372947
//             ],
//             [
//                 1.314697704530174,
//                 0.5131865752435943
//             ],
//             [
//                 1.32,
//                 0.5131865752435943
//             ],
//             [
//                 1.3253022954698261,
//                 0.5131865752435943
//             ],
//             [
//                 1.3303928465411623,
//                 0.5152951505372947
//             ],
//             [
//                 1.334142135623731,
//                 0.5190444396198634
//             ],
//             [
//                 1.3378914247062998,
//                 0.5227937287024321
//             ],
//             [
//                 1.34,
//                 0.5278842797737683
//             ],
//             [
//                 1.34,
//                 0.5331865752435944
//             ],
//             [
//                 1.33,
//                 0.5331865752435944
//             ],
//             [
//                 1.33,
//                 0.5305354275086813
//             ],
//             [
//                 1.3289457123531498,
//                 0.5279901519730132
//             ],
//             [
//                 1.3270710678118656,
//                 0.5261155074317289
//             ],
//             [
//                 1.3251964232705813,
//                 0.5242408628904445
//             ],
//             [
//                 1.322651147734913,
//                 0.5231865752435944
//             ],
//             [
//                 1.32,
//                 0.5231865752435944
//             ],
//             [
//                 1.3173488522650871,
//                 0.5231865752435944
//             ],
//             [
//                 1.3148035767294188,
//                 0.5242408628904445
//             ],
//             [
//                 1.3129289321881346,
//                 0.5261155074317289
//             ],
//             [
//                 1.3110542876468503,
//                 0.5279901519730132
//             ],
//             [
//                 1.31,
//                 0.5305354275086813
//             ],
//             [
//                 1.31,
//                 0.5331865752435944
//             ]
//         ],
//         "data77": [
//             [
//                 1.34,
//                 0.5331865752435944
//             ],
//             [
//                 1.34,
//                 0.5384888707134204
//             ],
//             [
//                 1.3378914247062998,
//                 0.5435794217847566
//             ],
//             [
//                 1.334142135623731,
//                 0.5473287108673254
//             ],
//             [
//                 1.3303928465411623,
//                 0.551077999949894
//             ],
//             [
//                 1.3253022954698261,
//                 0.5531865752435944
//             ],
//             [
//                 1.32,
//                 0.5531865752435944
//             ],
//             [
//                 1.314697704530174,
//                 0.5531865752435944
//             ],
//             [
//                 1.3096071534588378,
//                 0.551077999949894
//             ],
//             [
//                 1.305857864376269,
//                 0.5473287108673254
//             ],
//             [
//                 1.3021085752937003,
//                 0.5435794217847566
//             ],
//             [
//                 1.3,
//                 0.5384888707134204
//             ],
//             [
//                 1.3,
//                 0.5331865752435944
//             ],
//             [
//                 1.31,
//                 0.5331865752435944
//             ],
//             [
//                 1.31,
//                 0.5358377229785074
//             ],
//             [
//                 1.3110542876468503,
//                 0.5383829985141755
//             ],
//             [
//                 1.3129289321881346,
//                 0.5402576430554599
//             ],
//             [
//                 1.3148035767294188,
//                 0.5421322875967443
//             ],
//             [
//                 1.3173488522650871,
//                 0.5431865752435944
//             ],
//             [
//                 1.32,
//                 0.5431865752435944
//             ],
//             [
//                 1.322651147734913,
//                 0.5431865752435944
//             ],
//             [
//                 1.3251964232705813,
//                 0.5421322875967443
//             ],
//             [
//                 1.3270710678118656,
//                 0.5402576430554599
//             ],
//             [
//                 1.3289457123531498,
//                 0.5383829985141755
//             ],
//             [
//                 1.33,
//                 0.5358377229785074
//             ],
//             [
//                 1.33,
//                 0.5331865752435944
//             ]
//         ],
//         "data78": [
//             [
//                 1.4000000000000001,
//                 0.649164677804296,
//                 0.4696990968224999,
//                 0.45175253872432025
//             ],
//             [
//                 1.4400000000000002,
//                 0.649164677804296,
//                 0.4696990968224999,
//                 0.45175253872432025
//             ],
//             [
//                 1.4400000000000002,
//                 0.4696990968224999,
//                 0.45175253872432025,
//                 0.09999999999999992
//             ],
//             [
//                 1.4000000000000001,
//                 0.4696990968224999,
//                 0.45175253872432025,
//                 0.09999999999999992
//             ]
//         ],
//         "data79": [
//             [
//                 1.4400000000000002,
//                 0.649164677804296
//             ],
//             [
//                 1.4400000000000002,
//                 0.6544669732741221
//             ],
//             [
//                 1.4378914247063,
//                 0.6595575243454582
//             ],
//             [
//                 1.4341421356237312,
//                 0.663306813428027
//             ],
//             [
//                 1.4303928465411624,
//                 0.6670561025105957
//             ],
//             [
//                 1.4253022954698262,
//                 0.669164677804296
//             ],
//             [
//                 1.4200000000000002,
//                 0.669164677804296
//             ],
//             [
//                 1.414697704530174,
//                 0.669164677804296
//             ],
//             [
//                 1.409607153458838,
//                 0.6670561025105957
//             ],
//             [
//                 1.4058578643762691,
//                 0.663306813428027
//             ],
//             [
//                 1.4021085752937004,
//                 0.6595575243454582
//             ],
//             [
//                 1.4000000000000001,
//                 0.6544669732741221
//             ],
//             [
//                 1.4000000000000001,
//                 0.649164677804296
//             ],
//             [
//                 1.4000100000000002,
//                 0.649164677804296
//             ],
//             [
//                 1.4000100000000002,
//                 0.6544643221263872
//             ],
//             [
//                 1.4021175210060537,
//                 0.6595523279221877
//             ],
//             [
//                 1.405864935444081,
//                 0.663299742360215
//             ],
//             [
//                 1.4096123498821085,
//                 0.6670471567982426
//             ],
//             [
//                 1.414700355677909,
//                 0.669154677804296
//             ],
//             [
//                 1.4200000000000002,
//                 0.669154677804296
//             ],
//             [
//                 1.4252996443220913,
//                 0.669154677804296
//             ],
//             [
//                 1.4303876501178918,
//                 0.6670471567982426
//             ],
//             [
//                 1.4341350645559192,
//                 0.663299742360215
//             ],
//             [
//                 1.4378824789939466,
//                 0.6595523279221877
//             ],
//             [
//                 1.43999,
//                 0.6544643221263872
//             ],
//             [
//                 1.43999,
//                 0.649164677804296
//             ]
//         ],
//         "data80": [
//             [
//                 1.4000000000000001,
//                 0.4609166365932876
//             ],
//             [
//                 1.4000000000000001,
//                 0.45561434112346155
//             ],
//             [
//                 1.4021085752937004,
//                 0.45052379005212534
//             ],
//             [
//                 1.4058578643762691,
//                 0.4467745009695566
//             ],
//             [
//                 1.409607153458838,
//                 0.4430252118869879
//             ],
//             [
//                 1.414697704530174,
//                 0.44091663659328756
//             ],
//             [
//                 1.4200000000000002,
//                 0.44091663659328756
//             ],
//             [
//                 1.4253022954698262,
//                 0.44091663659328756
//             ],
//             [
//                 1.4303928465411624,
//                 0.4430252118869879
//             ],
//             [
//                 1.4341421356237312,
//                 0.4467745009695566
//             ],
//             [
//                 1.4378914247063,
//                 0.45052379005212534
//             ],
//             [
//                 1.4400000000000002,
//                 0.4556143411234615
//             ],
//             [
//                 1.4400000000000002,
//                 0.4609166365932876
//             ],
//             [
//                 1.4300000000000002,
//                 0.4609166365932876
//             ],
//             [
//                 1.4300000000000002,
//                 0.45826548885837454
//             ],
//             [
//                 1.42894571235315,
//                 0.45572021332270646
//             ],
//             [
//                 1.4270710678118657,
//                 0.45384556878142207
//             ],
//             [
//                 1.4251964232705814,
//                 0.45197092424013774
//             ],
//             [
//                 1.422651147734913,
//                 0.45091663659328757
//             ],
//             [
//                 1.4200000000000002,
//                 0.45091663659328757
//             ],
//             [
//                 1.4173488522650872,
//                 0.45091663659328757
//             ],
//             [
//                 1.414803576729419,
//                 0.45197092424013774
//             ],
//             [
//                 1.4129289321881346,
//                 0.45384556878142207
//             ],
//             [
//                 1.4110542876468504,
//                 0.45572021332270646
//             ],
//             [
//                 1.4100000000000001,
//                 0.45826548885837454
//             ],
//             [
//                 1.4100000000000001,
//                 0.4609166365932876
//             ]
//         ],
//         "data81": [
//             [
//                 1.4400000000000002,
//                 0.4609166365932876
//             ],
//             [
//                 1.4400000000000002,
//                 0.46621893206311366
//             ],
//             [
//                 1.4378914247063,
//                 0.4713094831344498
//             ],
//             [
//                 1.4341421356237312,
//                 0.47505877221701853
//             ],
//             [
//                 1.4303928465411624,
//                 0.47880806129958725
//             ],
//             [
//                 1.4253022954698262,
//                 0.4809166365932876
//             ],
//             [
//                 1.4200000000000002,
//                 0.4809166365932876
//             ],
//             [
//                 1.414697704530174,
//                 0.4809166365932876
//             ],
//             [
//                 1.409607153458838,
//                 0.47880806129958725
//             ],
//             [
//                 1.4058578643762691,
//                 0.47505877221701853
//             ],
//             [
//                 1.4021085752937004,
//                 0.4713094831344498
//             ],
//             [
//                 1.4000000000000001,
//                 0.46621893206311366
//             ],
//             [
//                 1.4000000000000001,
//                 0.4609166365932876
//             ],
//             [
//                 1.4100000000000001,
//                 0.4609166365932876
//             ],
//             [
//                 1.4100000000000001,
//                 0.4635677843282006
//             ],
//             [
//                 1.4110542876468504,
//                 0.4661130598638687
//             ],
//             [
//                 1.4129289321881346,
//                 0.4679877044051531
//             ],
//             [
//                 1.414803576729419,
//                 0.4698623489464374
//             ],
//             [
//                 1.4173488522650872,
//                 0.4709166365932876
//             ],
//             [
//                 1.4200000000000002,
//                 0.4709166365932876
//             ],
//             [
//                 1.422651147734913,
//                 0.4709166365932876
//             ],
//             [
//                 1.4251964232705814,
//                 0.4698623489464374
//             ],
//             [
//                 1.4270710678118657,
//                 0.4679877044051531
//             ],
//             [
//                 1.42894571235315,
//                 0.4661130598638687
//             ],
//             [
//                 1.4300000000000002,
//                 0.4635677843282006
//             ],
//             [
//                 1.4300000000000002,
//                 0.4609166365932876
//             ]
//         ],
//         "data82": [
//             [
//                 1.5,
//                 0.6466189339697693,
//                 0.467282013376013,
//                 0.4493483213166374
//             ],
//             [
//                 1.54,
//                 0.6466189339697693,
//                 0.467282013376013,
//                 0.4493483213166374
//             ],
//             [
//                 1.54,
//                 0.467282013376013,
//                 0.4493483213166374,
//                 0.10000000000000003
//             ],
//             [
//                 1.5,
//                 0.467282013376013,
//                 0.4493483213166374,
//                 0.10000000000000003
//             ]
//         ],
//         "data83": [
//             [
//                 1.54,
//                 0.6466189339697693
//             ],
//             [
//                 1.54,
//                 0.6519212294395954
//             ],
//             [
//                 1.5378914247062998,
//                 0.6570117805109316
//             ],
//             [
//                 1.534142135623731,
//                 0.6607610695935003
//             ],
//             [
//                 1.5303928465411623,
//                 0.664510358676069
//             ],
//             [
//                 1.525302295469826,
//                 0.6666189339697693
//             ],
//             [
//                 1.52,
//                 0.6666189339697693
//             ],
//             [
//                 1.514697704530174,
//                 0.6666189339697693
//             ],
//             [
//                 1.5096071534588378,
//                 0.664510358676069
//             ],
//             [
//                 1.505857864376269,
//                 0.6607610695935003
//             ],
//             [
//                 1.5021085752937002,
//                 0.6570117805109316
//             ],
//             [
//                 1.5,
//                 0.6519212294395954
//             ],
//             [
//                 1.5,
//                 0.6466189339697693
//             ],
//             [
//                 1.50001,
//                 0.6466189339697693
//             ],
//             [
//                 1.50001,
//                 0.6519185782918605
//             ],
//             [
//                 1.5021175210060536,
//                 0.657006584087661
//             ],
//             [
//                 1.505864935444081,
//                 0.6607539985256884
//             ],
//             [
//                 1.5096123498821084,
//                 0.6645014129637159
//             ],
//             [
//                 1.5147003556779088,
//                 0.6666089339697694
//             ],
//             [
//                 1.52,
//                 0.6666089339697694
//             ],
//             [
//                 1.5252996443220912,
//                 0.6666089339697694
//             ],
//             [
//                 1.5303876501178917,
//                 0.6645014129637159
//             ],
//             [
//                 1.534135064555919,
//                 0.6607539985256884
//             ],
//             [
//                 1.5378824789939465,
//                 0.657006584087661
//             ],
//             [
//                 1.53999,
//                 0.6519185782918605
//             ],
//             [
//                 1.53999,
//                 0.6466189339697693
//             ]
//         ],
//         "data84": [
//             [
//                 1.5,
//                 0.45823168531216163
//             ],
//             [
//                 1.5,
//                 0.45292938984233555
//             ],
//             [
//                 1.5021085752937002,
//                 0.4478388387709994
//             ],
//             [
//                 1.505857864376269,
//                 0.4440895496884307
//             ],
//             [
//                 1.5096071534588378,
//                 0.44034026060586196
//             ],
//             [
//                 1.514697704530174,
//                 0.4382316853121616
//             ],
//             [
//                 1.52,
//                 0.4382316853121616
//             ],
//             [
//                 1.525302295469826,
//                 0.4382316853121616
//             ],
//             [
//                 1.5303928465411623,
//                 0.44034026060586196
//             ],
//             [
//                 1.534142135623731,
//                 0.4440895496884307
//             ],
//             [
//                 1.5378914247062996,
//                 0.4478388387709994
//             ],
//             [
//                 1.54,
//                 0.45292938984233555
//             ],
//             [
//                 1.54,
//                 0.45823168531216163
//             ],
//             [
//                 1.53,
//                 0.45823168531216163
//             ],
//             [
//                 1.53,
//                 0.4555805375772486
//             ],
//             [
//                 1.5289457123531498,
//                 0.4530352620415805
//             ],
//             [
//                 1.5270710678118655,
//                 0.4511606175002961
//             ],
//             [
//                 1.5251964232705812,
//                 0.4492859729590118
//             ],
//             [
//                 1.522651147734913,
//                 0.4482316853121616
//             ],
//             [
//                 1.52,
//                 0.4482316853121616
//             ],
//             [
//                 1.517348852265087,
//                 0.4482316853121616
//             ],
//             [
//                 1.5148035767294188,
//                 0.4492859729590118
//             ],
//             [
//                 1.5129289321881345,
//                 0.4511606175002961
//             ],
//             [
//                 1.5110542876468502,
//                 0.4530352620415805
//             ],
//             [
//                 1.51,
//                 0.4555805375772486
//             ],
//             [
//                 1.51,
//                 0.45823168531216163
//             ]
//         ],
//         "data85": [
//             [
//                 1.54,
//                 0.45823168531216163
//             ],
//             [
//                 1.54,
//                 0.4635339807819877
//             ],
//             [
//                 1.5378914247062998,
//                 0.46862453185332387
//             ],
//             [
//                 1.534142135623731,
//                 0.4723738209358926
//             ],
//             [
//                 1.5303928465411623,
//                 0.4761231100184613
//             ],
//             [
//                 1.525302295469826,
//                 0.47823168531216165
//             ],
//             [
//                 1.52,
//                 0.47823168531216165
//             ],
//             [
//                 1.514697704530174,
//                 0.47823168531216165
//             ],
//             [
//                 1.5096071534588378,
//                 0.4761231100184613
//             ],
//             [
//                 1.505857864376269,
//                 0.4723738209358926
//             ],
//             [
//                 1.5021085752937002,
//                 0.46862453185332387
//             ],
//             [
//                 1.5,
//                 0.4635339807819877
//             ],
//             [
//                 1.5,
//                 0.45823168531216163
//             ],
//             [
//                 1.51,
//                 0.45823168531216163
//             ],
//             [
//                 1.51,
//                 0.46088283304707467
//             ],
//             [
//                 1.5110542876468502,
//                 0.46342810858274275
//             ],
//             [
//                 1.5129289321881345,
//                 0.46530275312402714
//             ],
//             [
//                 1.5148035767294188,
//                 0.46717739766531147
//             ],
//             [
//                 1.517348852265087,
//                 0.46823168531216164
//             ],
//             [
//                 1.52,
//                 0.46823168531216164
//             ],
//             [
//                 1.522651147734913,
//                 0.46823168531216164
//             ],
//             [
//                 1.5251964232705812,
//                 0.46717739766531147
//             ],
//             [
//                 1.5270710678118655,
//                 0.46530275312402714
//             ],
//             [
//                 1.5289457123531498,
//                 0.46342810858274275
//             ],
//             [
//                 1.53,
//                 0.46088283304707467
//             ],
//             [
//                 1.53,
//                 0.45823168531216163
//             ]
//         ],
//         "data86": [
//             [
//                 1.6,
//                 0.6992309732166535,
//                 0.5174254594980086,
//                 0.4992449081261441
//             ],
//             [
//                 1.6400000000000001,
//                 0.6992309732166535,
//                 0.5174254594980086,
//                 0.4992449081261441
//             ],
//             [
//                 1.6400000000000001,
//                 0.5174254594980086,
//                 0.4992449081261441,
//                 0.09999999999999992
//             ],
//             [
//                 1.6,
//                 0.5174254594980086,
//                 0.4992449081261441,
//                 0.09999999999999992
//             ]
//         ],
//         "data87": [
//             [
//                 1.6400000000000001,
//                 0.6992309732166535
//             ],
//             [
//                 1.6400000000000001,
//                 0.7045332686864796
//             ],
//             [
//                 1.6378914247063,
//                 0.7096238197578157
//             ],
//             [
//                 1.6341421356237311,
//                 0.7133731088403845
//             ],
//             [
//                 1.6303928465411623,
//                 0.7171223979229532
//             ],
//             [
//                 1.6253022954698262,
//                 0.7192309732166535
//             ],
//             [
//                 1.62,
//                 0.7192309732166535
//             ],
//             [
//                 1.614697704530174,
//                 0.7192309732166535
//             ],
//             [
//                 1.6096071534588379,
//                 0.7171223979229532
//             ],
//             [
//                 1.605857864376269,
//                 0.7133731088403845
//             ],
//             [
//                 1.6021085752937003,
//                 0.7096238197578157
//             ],
//             [
//                 1.6,
//                 0.7045332686864796
//             ],
//             [
//                 1.6,
//                 0.6992309732166535
//             ],
//             [
//                 1.6000100000000002,
//                 0.6992309732166535
//             ],
//             [
//                 1.6000100000000002,
//                 0.7045306175387447
//             ],
//             [
//                 1.6021175210060536,
//                 0.7096186233345452
//             ],
//             [
//                 1.605864935444081,
//                 0.7133660377725726
//             ],
//             [
//                 1.6096123498821084,
//                 0.7171134522106001
//             ],
//             [
//                 1.614700355677909,
//                 0.7192209732166536
//             ],
//             [
//                 1.62,
//                 0.7192209732166536
//             ],
//             [
//                 1.6252996443220913,
//                 0.7192209732166536
//             ],
//             [
//                 1.6303876501178918,
//                 0.7171134522106001
//             ],
//             [
//                 1.6341350645559192,
//                 0.7133660377725726
//             ],
//             [
//                 1.6378824789939466,
//                 0.7096186233345452
//             ],
//             [
//                 1.63999,
//                 0.7045306175387447
//             ],
//             [
//                 1.63999,
//                 0.6992309732166535
//             ]
//         ],
//         "data88": [
//             [
//                 1.6,
//                 0.5137206784554312
//             ],
//             [
//                 1.6,
//                 0.5084183829856052
//             ],
//             [
//                 1.6021085752937003,
//                 0.503327831914269
//             ],
//             [
//                 1.605857864376269,
//                 0.4995785428317003
//             ],
//             [
//                 1.6096071534588379,
//                 0.49582925374913156
//             ],
//             [
//                 1.614697704530174,
//                 0.4937206784554312
//             ],
//             [
//                 1.62,
//                 0.4937206784554312
//             ],
//             [
//                 1.6253022954698262,
//                 0.4937206784554312
//             ],
//             [
//                 1.6303928465411623,
//                 0.49582925374913156
//             ],
//             [
//                 1.6341421356237311,
//                 0.4995785428317003
//             ],
//             [
//                 1.6378914247062997,
//                 0.503327831914269
//             ],
//             [
//                 1.6400000000000001,
//                 0.5084183829856052
//             ],
//             [
//                 1.6400000000000001,
//                 0.5137206784554312
//             ],
//             [
//                 1.6300000000000001,
//                 0.5137206784554312
//             ],
//             [
//                 1.6300000000000001,
//                 0.5110695307205182
//             ],
//             [
//                 1.6289457123531499,
//                 0.5085242551848501
//             ],
//             [
//                 1.6270710678118656,
//                 0.5066496106435657
//             ],
//             [
//                 1.6251964232705813,
//                 0.5047749661022813
//             ],
//             [
//                 1.622651147734913,
//                 0.5037206784554312
//             ],
//             [
//                 1.62,
//                 0.5037206784554312
//             ],
//             [
//                 1.6173488522650872,
//                 0.5037206784554312
//             ],
//             [
//                 1.6148035767294189,
//                 0.5047749661022813
//             ],
//             [
//                 1.6129289321881346,
//                 0.5066496106435657
//             ],
//             [
//                 1.6110542876468503,
//                 0.5085242551848501
//             ],
//             [
//                 1.61,
//                 0.5110695307205182
//             ],
//             [
//                 1.61,
//                 0.5137206784554312
//             ]
//         ],
//         "data89": [
//             [
//                 1.6400000000000001,
//                 0.5137206784554312
//             ],
//             [
//                 1.6400000000000001,
//                 0.5190229739252573
//             ],
//             [
//                 1.6378914247063,
//                 0.5241135249965935
//             ],
//             [
//                 1.6341421356237311,
//                 0.5278628140791622
//             ],
//             [
//                 1.6303928465411623,
//                 0.5316121031617309
//             ],
//             [
//                 1.6253022954698262,
//                 0.5337206784554313
//             ],
//             [
//                 1.62,
//                 0.5337206784554313
//             ],
//             [
//                 1.614697704530174,
//                 0.5337206784554313
//             ],
//             [
//                 1.6096071534588379,
//                 0.5316121031617309
//             ],
//             [
//                 1.605857864376269,
//                 0.5278628140791622
//             ],
//             [
//                 1.6021085752937003,
//                 0.5241135249965935
//             ],
//             [
//                 1.6,
//                 0.5190229739252573
//             ],
//             [
//                 1.6,
//                 0.5137206784554312
//             ],
//             [
//                 1.61,
//                 0.5137206784554312
//             ],
//             [
//                 1.61,
//                 0.5163718261903443
//             ],
//             [
//                 1.6110542876468503,
//                 0.5189171017260124
//             ],
//             [
//                 1.6129289321881346,
//                 0.5207917462672967
//             ],
//             [
//                 1.6148035767294189,
//                 0.5226663908085811
//             ],
//             [
//                 1.6173488522650872,
//                 0.5237206784554312
//             ],
//             [
//                 1.62,
//                 0.5237206784554312
//             ],
//             [
//                 1.622651147734913,
//                 0.5237206784554312
//             ],
//             [
//                 1.6251964232705813,
//                 0.5226663908085811
//             ],
//             [
//                 1.6270710678118656,
//                 0.5207917462672967
//             ],
//             [
//                 1.6289457123531499,
//                 0.5189171017260124
//             ],
//             [
//                 1.6300000000000001,
//                 0.5163718261903443
//             ],
//             [
//                 1.6300000000000001,
//                 0.5137206784554312
//             ]
//         ],
//         "data90": [
//             [
//                 1.7000000000000002,
//                 0.6744099708300186,
//                 0.49372108412664695,
//                 0.47565219545630977
//             ],
//             [
//                 1.7400000000000002,
//                 0.6744099708300186,
//                 0.49372108412664695,
//                 0.47565219545630977
//             ],
//             [
//                 1.7400000000000002,
//                 0.49372108412664695,
//                 0.47565219545630977,
//                 0.09999999999999998
//             ],
//             [
//                 1.7000000000000002,
//                 0.49372108412664695,
//                 0.47565219545630977,
//                 0.09999999999999998
//             ]
//         ],
//         "data91": [
//             [
//                 1.7400000000000002,
//                 0.6744099708300186
//             ],
//             [
//                 1.7400000000000002,
//                 0.6797122662998447
//             ],
//             [
//                 1.7378914247063,
//                 0.6848028173711809
//             ],
//             [
//                 1.7341421356237312,
//                 0.6885521064537496
//             ],
//             [
//                 1.7303928465411624,
//                 0.6923013955363183
//             ],
//             [
//                 1.7253022954698263,
//                 0.6944099708300187
//             ],
//             [
//                 1.7200000000000002,
//                 0.6944099708300187
//             ],
//             [
//                 1.7146977045301741,
//                 0.6944099708300187
//             ],
//             [
//                 1.709607153458838,
//                 0.6923013955363183
//             ],
//             [
//                 1.7058578643762692,
//                 0.6885521064537496
//             ],
//             [
//                 1.7021085752937004,
//                 0.6848028173711809
//             ],
//             [
//                 1.7000000000000002,
//                 0.6797122662998447
//             ],
//             [
//                 1.7000000000000002,
//                 0.6744099708300186
//             ],
//             [
//                 1.7000100000000002,
//                 0.6744099708300186
//             ],
//             [
//                 1.7000100000000002,
//                 0.6797096151521098
//             ],
//             [
//                 1.7021175210060537,
//                 0.6847976209479103
//             ],
//             [
//                 1.7058649354440811,
//                 0.6885450353859377
//             ],
//             [
//                 1.7096123498821085,
//                 0.6922924498239652
//             ],
//             [
//                 1.714700355677909,
//                 0.6943999708300187
//             ],
//             [
//                 1.7200000000000002,
//                 0.6943999708300187
//             ],
//             [
//                 1.7252996443220914,
//                 0.6943999708300187
//             ],
//             [
//                 1.7303876501178919,
//                 0.6922924498239652
//             ],
//             [
//                 1.7341350645559193,
//                 0.6885450353859377
//             ],
//             [
//                 1.7378824789939467,
//                 0.6847976209479103
//             ],
//             [
//                 1.7399900000000001,
//                 0.6797096151521098
//             ],
//             [
//                 1.7399900000000001,
//                 0.6744099708300186
//             ]
//         ],
//         "data92": [
//             [
//                 1.7000000000000002,
//                 0.48754240346445327
//             ],
//             [
//                 1.7000000000000002,
//                 0.48224010799462724
//             ],
//             [
//                 1.7021085752937004,
//                 0.47714955692329103
//             ],
//             [
//                 1.7058578643762692,
//                 0.4734002678407223
//             ],
//             [
//                 1.709607153458838,
//                 0.4696509787581536
//             ],
//             [
//                 1.7146977045301741,
//                 0.46754240346445325
//             ],
//             [
//                 1.7200000000000002,
//                 0.46754240346445325
//             ],
//             [
//                 1.7253022954698263,
//                 0.46754240346445325
//             ],
//             [
//                 1.7303928465411624,
//                 0.4696509787581536
//             ],
//             [
//                 1.7341421356237312,
//                 0.4734002678407223
//             ],
//             [
//                 1.7378914247062998,
//                 0.47714955692329103
//             ],
//             [
//                 1.7400000000000002,
//                 0.4822401079946272
//             ],
//             [
//                 1.7400000000000002,
//                 0.48754240346445327
//             ],
//             [
//                 1.7300000000000002,
//                 0.48754240346445327
//             ],
//             [
//                 1.7300000000000002,
//                 0.4848912557295402
//             ],
//             [
//                 1.72894571235315,
//                 0.48234598019387215
//             ],
//             [
//                 1.7270710678118657,
//                 0.48047133565258776
//             ],
//             [
//                 1.7251964232705814,
//                 0.47859669111130343
//             ],
//             [
//                 1.7226511477349131,
//                 0.47754240346445326
//             ],
//             [
//                 1.7200000000000002,
//                 0.47754240346445326
//             ],
//             [
//                 1.7173488522650873,
//                 0.47754240346445326
//             ],
//             [
//                 1.714803576729419,
//                 0.47859669111130343
//             ],
//             [
//                 1.7129289321881347,
//                 0.48047133565258776
//             ],
//             [
//                 1.7110542876468504,
//                 0.48234598019387215
//             ],
//             [
//                 1.7100000000000002,
//                 0.4848912557295402
//             ],
//             [
//                 1.7100000000000002,
//                 0.48754240346445327
//             ]
//         ],
//         "data93": [
//             [
//                 1.7400000000000002,
//                 0.48754240346445327
//             ],
//             [
//                 1.7400000000000002,
//                 0.49284469893427935
//             ],
//             [
//                 1.7378914247063,
//                 0.4979352500056155
//             ],
//             [
//                 1.7341421356237312,
//                 0.5016845390881842
//             ],
//             [
//                 1.7303928465411624,
//                 0.505433828170753
//             ],
//             [
//                 1.7253022954698263,
//                 0.5075424034644533
//             ],
//             [
//                 1.7200000000000002,
//                 0.5075424034644533
//             ],
//             [
//                 1.7146977045301741,
//                 0.5075424034644533
//             ],
//             [
//                 1.709607153458838,
//                 0.505433828170753
//             ],
//             [
//                 1.7058578643762692,
//                 0.5016845390881842
//             ],
//             [
//                 1.7021085752937004,
//                 0.4979352500056155
//             ],
//             [
//                 1.7000000000000002,
//                 0.49284469893427935
//             ],
//             [
//                 1.7000000000000002,
//                 0.48754240346445327
//             ],
//             [
//                 1.7100000000000002,
//                 0.48754240346445327
//             ],
//             [
//                 1.7100000000000002,
//                 0.4901935511993663
//             ],
//             [
//                 1.7110542876468504,
//                 0.4927388267350344
//             ],
//             [
//                 1.7129289321881347,
//                 0.4946134712763188
//             ],
//             [
//                 1.714803576729419,
//                 0.4964881158176031
//             ],
//             [
//                 1.7173488522650873,
//                 0.4975424034644533
//             ],
//             [
//                 1.7200000000000002,
//                 0.4975424034644533
//             ],
//             [
//                 1.7226511477349131,
//                 0.4975424034644533
//             ],
//             [
//                 1.7251964232705814,
//                 0.4964881158176031
//             ],
//             [
//                 1.7270710678118657,
//                 0.4946134712763188
//             ],
//             [
//                 1.72894571235315,
//                 0.4927388267350344
//             ],
//             [
//                 1.7300000000000002,
//                 0.4901935511993663
//             ],
//             [
//                 1.7300000000000002,
//                 0.48754240346445327
//             ]
//         ],
//         "data94": [
//             [
//                 1.8,
//                 0.6559533280297004,
//                 0.47614953500586454,
//                 0.45816915570348093
//             ],
//             [
//                 1.84,
//                 0.6559533280297004,
//                 0.47614953500586454,
//                 0.45816915570348093
//             ],
//             [
//                 1.84,
//                 0.47614953500586454,
//                 0.45816915570348093,
//                 0.09999999999999998
//             ],
//             [
//                 1.8,
//                 0.47614953500586454,
//                 0.45816915570348093,
//                 0.09999999999999998
//             ]
//         ],
//         "data95": [
//             [
//                 1.84,
//                 0.6559533280297004
//             ],
//             [
//                 1.84,
//                 0.6612556234995265
//             ],
//             [
//                 1.8378914247062998,
//                 0.6663461745708626
//             ],
//             [
//                 1.834142135623731,
//                 0.6700954636534314
//             ],
//             [
//                 1.8303928465411623,
//                 0.6738447527360001
//             ],
//             [
//                 1.8253022954698261,
//                 0.6759533280297004
//             ],
//             [
//                 1.82,
//                 0.6759533280297004
//             ],
//             [
//                 1.814697704530174,
//                 0.6759533280297004
//             ],
//             [
//                 1.8096071534588378,
//                 0.6738447527360001
//             ],
//             [
//                 1.805857864376269,
//                 0.6700954636534314
//             ],
//             [
//                 1.8021085752937003,
//                 0.6663461745708626
//             ],
//             [
//                 1.8,
//                 0.6612556234995265
//             ],
//             [
//                 1.8,
//                 0.6559533280297004
//             ],
//             [
//                 1.80001,
//                 0.6559533280297004
//             ],
//             [
//                 1.80001,
//                 0.6612529723517916
//             ],
//             [
//                 1.8021175210060536,
//                 0.6663409781475921
//             ],
//             [
//                 1.805864935444081,
//                 0.6700883925856195
//             ],
//             [
//                 1.8096123498821084,
//                 0.673835807023647
//             ],
//             [
//                 1.8147003556779089,
//                 0.6759433280297005
//             ],
//             [
//                 1.82,
//                 0.6759433280297005
//             ],
//             [
//                 1.8252996443220912,
//                 0.6759433280297005
//             ],
//             [
//                 1.8303876501178917,
//                 0.673835807023647
//             ],
//             [
//                 1.8341350645559191,
//                 0.6700883925856195
//             ],
//             [
//                 1.8378824789939465,
//                 0.6663409781475921
//             ],
//             [
//                 1.83999,
//                 0.6612529723517916
//             ],
//             [
//                 1.83999,
//                 0.6559533280297004
//             ]
//         ],
//         "data96": [
//             [
//                 1.8,
//                 0.46807650667629014
//             ],
//             [
//                 1.8,
//                 0.4627742112064641
//             ],
//             [
//                 1.8021085752937003,
//                 0.4576836601351279
//             ],
//             [
//                 1.805857864376269,
//                 0.4539343710525592
//             ],
//             [
//                 1.8096071534588378,
//                 0.45018508196999046
//             ],
//             [
//                 1.814697704530174,
//                 0.4480765066762901
//             ],
//             [
//                 1.82,
//                 0.4480765066762901
//             ],
//             [
//                 1.8253022954698261,
//                 0.4480765066762901
//             ],
//             [
//                 1.8303928465411623,
//                 0.45018508196999046
//             ],
//             [
//                 1.834142135623731,
//                 0.4539343710525592
//             ],
//             [
//                 1.8378914247062998,
//                 0.4576836601351279
//             ],
//             [
//                 1.84,
//                 0.46277421120646406
//             ],
//             [
//                 1.84,
//                 0.46807650667629014
//             ],
//             [
//                 1.83,
//                 0.46807650667629014
//             ],
//             [
//                 1.83,
//                 0.4654253589413771
//             ],
//             [
//                 1.8289457123531498,
//                 0.462880083405709
//             ],
//             [
//                 1.8270710678118656,
//                 0.46100543886442463
//             ],
//             [
//                 1.8251964232705813,
//                 0.4591307943231403
//             ],
//             [
//                 1.822651147734913,
//                 0.45807650667629013
//             ],
//             [
//                 1.82,
//                 0.45807650667629013
//             ],
//             [
//                 1.8173488522650871,
//                 0.45807650667629013
//             ],
//             [
//                 1.8148035767294188,
//                 0.4591307943231403
//             ],
//             [
//                 1.8129289321881346,
//                 0.46100543886442463
//             ],
//             [
//                 1.8110542876468503,
//                 0.462880083405709
//             ],
//             [
//                 1.81,
//                 0.4654253589413771
//             ],
//             [
//                 1.81,
//                 0.46807650667629014
//             ]
//         ],
//         "data97": [
//             [
//                 1.84,
//                 0.46807650667629014
//             ],
//             [
//                 1.84,
//                 0.4733788021461162
//             ],
//             [
//                 1.8378914247062998,
//                 0.4784693532174524
//             ],
//             [
//                 1.834142135623731,
//                 0.4822186423000211
//             ],
//             [
//                 1.8303928465411623,
//                 0.4859679313825898
//             ],
//             [
//                 1.8253022954698261,
//                 0.48807650667629016
//             ],
//             [
//                 1.82,
//                 0.48807650667629016
//             ],
//             [
//                 1.814697704530174,
//                 0.48807650667629016
//             ],
//             [
//                 1.8096071534588378,
//                 0.4859679313825898
//             ],
//             [
//                 1.805857864376269,
//                 0.4822186423000211
//             ],
//             [
//                 1.8021085752937003,
//                 0.4784693532174524
//             ],
//             [
//                 1.8,
//                 0.4733788021461162
//             ],
//             [
//                 1.8,
//                 0.46807650667629014
//             ],
//             [
//                 1.81,
//                 0.46807650667629014
//             ],
//             [
//                 1.81,
//                 0.4707276544112032
//             ],
//             [
//                 1.8110542876468503,
//                 0.47327292994687126
//             ],
//             [
//                 1.8129289321881346,
//                 0.47514757448815564
//             ],
//             [
//                 1.8148035767294188,
//                 0.47702221902944
//             ],
//             [
//                 1.8173488522650871,
//                 0.47807650667629015
//             ],
//             [
//                 1.82,
//                 0.47807650667629015
//             ],
//             [
//                 1.822651147734913,
//                 0.47807650667629015
//             ],
//             [
//                 1.8251964232705813,
//                 0.47702221902944
//             ],
//             [
//                 1.8270710678118656,
//                 0.47514757448815564
//             ],
//             [
//                 1.8289457123531498,
//                 0.47327292994687126
//             ],
//             [
//                 1.83,
//                 0.4707276544112032
//             ],
//             [
//                 1.83,
//                 0.46807650667629014
//             ]
//         ],
//         "data98": [
//             [
//                 1.9000000000000001,
//                 0.5403341288782817,
//                 0.3674506860521012,
//                 0.35016234176948313,
//                 0.3328739974868651,
//                 0.298297308921629,
//                 0.2637206203563929,
//                 0.15999055466068457
//             ],
//             [
//                 1.9400000000000002,
//                 0.5403341288782817,
//                 0.3674506860521012,
//                 0.35016234176948313,
//                 0.3328739974868651,
//                 0.298297308921629,
//                 0.2637206203563929,
//                 0.15999055466068457
//             ],
//             [
//                 1.9400000000000002,
//                 0.3674506860521012,
//                 0.35016234176948313,
//                 0.3328739974868651,
//                 0.298297308921629,
//                 0.2637206203563929,
//                 0.15999055466068457,
//                 0.09999999999999995
//             ],
//             [
//                 1.9000000000000001,
//                 0.3674506860521012,
//                 0.35016234176948313,
//                 0.3328739974868651,
//                 0.298297308921629,
//                 0.2637206203563929,
//                 0.15999055466068457,
//                 0.09999999999999995
//             ]
//         ],
//         "data99": [
//             [
//                 1.9400000000000002,
//                 0.5403341288782817
//             ],
//             [
//                 1.9400000000000002,
//                 0.5456364243481078
//             ],
//             [
//                 1.9378914247063,
//                 0.5507269754194439
//             ],
//             [
//                 1.9341421356237312,
//                 0.5544762645020127
//             ],
//             [
//                 1.9303928465411624,
//                 0.5582255535845814
//             ],
//             [
//                 1.9253022954698262,
//                 0.5603341288782817
//             ],
//             [
//                 1.9200000000000002,
//                 0.5603341288782817
//             ],
//             [
//                 1.914697704530174,
//                 0.5603341288782817
//             ],
//             [
//                 1.909607153458838,
//                 0.5582255535845814
//             ],
//             [
//                 1.9058578643762691,
//                 0.5544762645020127
//             ],
//             [
//                 1.9021085752937004,
//                 0.5507269754194439
//             ],
//             [
//                 1.9000000000000001,
//                 0.5456364243481078
//             ],
//             [
//                 1.9000000000000001,
//                 0.5403341288782817
//             ],
//             [
//                 1.9000100000000002,
//                 0.5403341288782817
//             ],
//             [
//                 1.9000100000000002,
//                 0.5456337732003729
//             ],
//             [
//                 1.9021175210060537,
//                 0.5507217789961734
//             ],
//             [
//                 1.905864935444081,
//                 0.5544691934342008
//             ],
//             [
//                 1.9096123498821085,
//                 0.5582166078722283
//             ],
//             [
//                 1.914700355677909,
//                 0.5603241288782818
//             ],
//             [
//                 1.9200000000000002,
//                 0.5603241288782818
//             ],
//             [
//                 1.9252996443220913,
//                 0.5603241288782818
//             ],
//             [
//                 1.9303876501178918,
//                 0.5582166078722283
//             ],
//             [
//                 1.9341350645559192,
//                 0.5544691934342008
//             ],
//             [
//                 1.9378824789939466,
//                 0.5507217789961734
//             ],
//             [
//                 1.93999,
//                 0.5456337732003729
//             ],
//             [
//                 1.93999,
//                 0.5403341288782817
//             ]
//         ],
//         "data100": [
//             [
//                 1.9000000000000001,
//                 0.34613496932515336
//             ],
//             [
//                 1.9000000000000001,
//                 0.34083267385532734
//             ],
//             [
//                 1.9021085752937004,
//                 0.3357421227839911
//             ],
//             [
//                 1.9058578643762691,
//                 0.3319928337014224
//             ],
//             [
//                 1.909607153458838,
//                 0.3282435446188537
//             ],
//             [
//                 1.914697704530174,
//                 0.32613496932515335
//             ],
//             [
//                 1.9200000000000002,
//                 0.32613496932515335
//             ],
//             [
//                 1.9253022954698262,
//                 0.32613496932515335
//             ],
//             [
//                 1.9303928465411624,
//                 0.3282435446188537
//             ],
//             [
//                 1.9341421356237312,
//                 0.3319928337014224
//             ],
//             [
//                 1.9378914247063,
//                 0.3357421227839911
//             ],
//             [
//                 1.9400000000000002,
//                 0.3408326738553273
//             ],
//             [
//                 1.9400000000000002,
//                 0.34613496932515336
//             ],
//             [
//                 1.9300000000000002,
//                 0.34613496932515336
//             ],
//             [
//                 1.9300000000000002,
//                 0.3434838215902403
//             ],
//             [
//                 1.92894571235315,
//                 0.34093854605457224
//             ],
//             [
//                 1.9270710678118657,
//                 0.33906390151328786
//             ],
//             [
//                 1.9251964232705814,
//                 0.3371892569720035
//             ],
//             [
//                 1.922651147734913,
//                 0.33613496932515335
//             ],
//             [
//                 1.9200000000000002,
//                 0.33613496932515335
//             ],
//             [
//                 1.9173488522650872,
//                 0.33613496932515335
//             ],
//             [
//                 1.914803576729419,
//                 0.3371892569720035
//             ],
//             [
//                 1.9129289321881346,
//                 0.33906390151328786
//             ],
//             [
//                 1.9110542876468504,
//                 0.34093854605457224
//             ],
//             [
//                 1.9100000000000001,
//                 0.3434838215902403
//             ],
//             [
//                 1.9100000000000001,
//                 0.34613496932515336
//             ]
//         ],
//         "data101": [
//             [
//                 1.9400000000000002,
//                 0.34613496932515336
//             ],
//             [
//                 1.9400000000000002,
//                 0.35143726479497944
//             ],
//             [
//                 1.9378914247063,
//                 0.3565278158663156
//             ],
//             [
//                 1.9341421356237312,
//                 0.3602771049488843
//             ],
//             [
//                 1.9303928465411624,
//                 0.36402639403145304
//             ],
//             [
//                 1.9253022954698262,
//                 0.3661349693251534
//             ],
//             [
//                 1.9200000000000002,
//                 0.3661349693251534
//             ],
//             [
//                 1.914697704530174,
//                 0.3661349693251534
//             ],
//             [
//                 1.909607153458838,
//                 0.36402639403145304
//             ],
//             [
//                 1.9058578643762691,
//                 0.3602771049488843
//             ],
//             [
//                 1.9021085752937004,
//                 0.3565278158663156
//             ],
//             [
//                 1.9000000000000001,
//                 0.35143726479497944
//             ],
//             [
//                 1.9000000000000001,
//                 0.34613496932515336
//             ],
//             [
//                 1.9100000000000001,
//                 0.34613496932515336
//             ],
//             [
//                 1.9100000000000001,
//                 0.3487861170600664
//             ],
//             [
//                 1.9110542876468504,
//                 0.3513313925957345
//             ],
//             [
//                 1.9129289321881346,
//                 0.35320603713701887
//             ],
//             [
//                 1.914803576729419,
//                 0.3550806816783032
//             ],
//             [
//                 1.9173488522650872,
//                 0.35613496932515337
//             ],
//             [
//                 1.9200000000000002,
//                 0.35613496932515337
//             ],
//             [
//                 1.922651147734913,
//                 0.35613496932515337
//             ],
//             [
//                 1.9251964232705814,
//                 0.3550806816783032
//             ],
//             [
//                 1.9270710678118657,
//                 0.35320603713701887
//             ],
//             [
//                 1.92894571235315,
//                 0.3513313925957345
//             ],
//             [
//                 1.9300000000000002,
//                 0.3487861170600664
//             ],
//             [
//                 1.9300000000000002,
//                 0.34613496932515336
//             ]
//         ],
//         "data102": [
//             [
//                 2.0,
//                 0.5503049588968444,
//                 0.3767101405094718,
//                 0.35935065867073457
//             ],
//             [
//                 2.04,
//                 0.5503049588968444,
//                 0.3767101405094718,
//                 0.35935065867073457
//             ],
//             [
//                 2.04,
//                 0.3767101405094718,
//                 0.35935065867073457,
//                 0.09999999999999998
//             ],
//             [
//                 2.0,
//                 0.3767101405094718,
//                 0.35935065867073457,
//                 0.09999999999999998
//             ]
//         ],
//         "data103": [
//             [
//                 2.04,
//                 0.5503049588968444
//             ],
//             [
//                 2.04,
//                 0.5556072543666705
//             ],
//             [
//                 2.0378914247062996,
//                 0.5606978054380066
//             ],
//             [
//                 2.034142135623731,
//                 0.5644470945205754
//             ],
//             [
//                 2.0303928465411625,
//                 0.5681963836031441
//             ],
//             [
//                 2.025302295469826,
//                 0.5703049588968444
//             ],
//             [
//                 2.02,
//                 0.5703049588968444
//             ],
//             [
//                 2.014697704530174,
//                 0.5703049588968444
//             ],
//             [
//                 2.0096071534588376,
//                 0.5681963836031441
//             ],
//             [
//                 2.005857864376269,
//                 0.5644470945205754
//             ],
//             [
//                 2.0021085752937005,
//                 0.5606978054380066
//             ],
//             [
//                 2.0,
//                 0.5556072543666705
//             ],
//             [
//                 2.0,
//                 0.5503049588968444
//             ],
//             [
//                 2.00001,
//                 0.5503049588968444
//             ],
//             [
//                 2.00001,
//                 0.5556046032189356
//             ],
//             [
//                 2.0021175210060536,
//                 0.560692609014736
//             ],
//             [
//                 2.0058649354440807,
//                 0.5644400234527635
//             ],
//             [
//                 2.0096123498821084,
//                 0.568187437890791
//             ],
//             [
//                 2.014700355677909,
//                 0.5702949588968445
//             ],
//             [
//                 2.02,
//                 0.5702949588968445
//             ],
//             [
//                 2.025299644322091,
//                 0.5702949588968445
//             ],
//             [
//                 2.0303876501178917,
//                 0.568187437890791
//             ],
//             [
//                 2.0341350645559193,
//                 0.5644400234527635
//             ],
//             [
//                 2.0378824789939465,
//                 0.560692609014736
//             ],
//             [
//                 2.03999,
//                 0.5556046032189356
//             ],
//             [
//                 2.03999,
//                 0.5503049588968444
//             ]
//         ],
//         "data104": [
//             [
//                 2.0,
//                 0.3566510285095633
//             ],
//             [
//                 2.0,
//                 0.35134873303973724
//             ],
//             [
//                 2.0021085752937005,
//                 0.3462581819684011
//             ],
//             [
//                 2.005857864376269,
//                 0.34250889288583236
//             ],
//             [
//                 2.0096071534588376,
//                 0.33875960380326364
//             ],
//             [
//                 2.014697704530174,
//                 0.3366510285095633
//             ],
//             [
//                 2.02,
//                 0.3366510285095633
//             ],
//             [
//                 2.025302295469826,
//                 0.3366510285095633
//             ],
//             [
//                 2.0303928465411625,
//                 0.33875960380326364
//             ],
//             [
//                 2.034142135623731,
//                 0.34250889288583236
//             ],
//             [
//                 2.0378914247062996,
//                 0.3462581819684011
//             ],
//             [
//                 2.04,
//                 0.35134873303973724
//             ],
//             [
//                 2.04,
//                 0.3566510285095633
//             ],
//             [
//                 2.0300000000000002,
//                 0.3566510285095633
//             ],
//             [
//                 2.0300000000000002,
//                 0.3539998807746503
//             ],
//             [
//                 2.02894571235315,
//                 0.3514546052389822
//             ],
//             [
//                 2.0270710678118653,
//                 0.3495799606976978
//             ],
//             [
//                 2.025196423270581,
//                 0.3477053161564135
//             ],
//             [
//                 2.022651147734913,
//                 0.3466510285095633
//             ],
//             [
//                 2.02,
//                 0.3466510285095633
//             ],
//             [
//                 2.017348852265087,
//                 0.3466510285095633
//             ],
//             [
//                 2.014803576729419,
//                 0.3477053161564135
//             ],
//             [
//                 2.0129289321881347,
//                 0.3495799606976978
//             ],
//             [
//                 2.01105428764685,
//                 0.3514546052389822
//             ],
//             [
//                 2.01,
//                 0.3539998807746503
//             ],
//             [
//                 2.01,
//                 0.3566510285095633
//             ]
//         ],
//         "data105": [
//             [
//                 2.04,
//                 0.3566510285095633
//             ],
//             [
//                 2.04,
//                 0.3619533239793894
//             ],
//             [
//                 2.0378914247062996,
//                 0.36704387505072555
//             ],
//             [
//                 2.034142135623731,
//                 0.3707931641332943
//             ],
//             [
//                 2.0303928465411625,
//                 0.374542453215863
//             ],
//             [
//                 2.025302295469826,
//                 0.37665102850956333
//             ],
//             [
//                 2.02,
//                 0.37665102850956333
//             ],
//             [
//                 2.014697704530174,
//                 0.37665102850956333
//             ],
//             [
//                 2.0096071534588376,
//                 0.374542453215863
//             ],
//             [
//                 2.005857864376269,
//                 0.3707931641332943
//             ],
//             [
//                 2.0021085752937005,
//                 0.36704387505072555
//             ],
//             [
//                 2.0,
//                 0.3619533239793894
//             ],
//             [
//                 2.0,
//                 0.3566510285095633
//             ],
//             [
//                 2.01,
//                 0.3566510285095633
//             ],
//             [
//                 2.01,
//                 0.35930217624447636
//             ],
//             [
//                 2.01105428764685,
//                 0.36184745178014444
//             ],
//             [
//                 2.0129289321881347,
//                 0.3637220963214288
//             ],
//             [
//                 2.014803576729419,
//                 0.36559674086271315
//             ],
//             [
//                 2.017348852265087,
//                 0.3666510285095633
//             ],
//             [
//                 2.02,
//                 0.3666510285095633
//             ],
//             [
//                 2.022651147734913,
//                 0.3666510285095633
//             ],
//             [
//                 2.025196423270581,
//                 0.36559674086271315
//             ],
//             [
//                 2.0270710678118653,
//                 0.3637220963214288
//             ],
//             [
//                 2.02894571235315,
//                 0.36184745178014444
//             ],
//             [
//                 2.0300000000000002,
//                 0.35930217624447636
//             ],
//             [
//                 2.0300000000000002,
//                 0.3566510285095633
//             ]
//         ],
//         "data106": [
//             [
//                 2.1,
//                 0.6608326703792098,
//                 0.4807900795672644,
//                 0.46278582048606987
//             ],
//             [
//                 2.14,
//                 0.6608326703792098,
//                 0.4807900795672644,
//                 0.46278582048606987
//             ],
//             [
//                 2.14,
//                 0.4807900795672644,
//                 0.46278582048606987,
//                 0.09999999999999992
//             ],
//             [
//                 2.1,
//                 0.4807900795672644,
//                 0.46278582048606987,
//                 0.09999999999999992
//             ]
//         ],
//         "data107": [
//             [
//                 2.14,
//                 0.6608326703792098
//             ],
//             [
//                 2.14,
//                 0.6661349658490359
//             ],
//             [
//                 2.1378914247062997,
//                 0.671225516920372
//             ],
//             [
//                 2.134142135623731,
//                 0.6749748060029408
//             ],
//             [
//                 2.1303928465411626,
//                 0.6787240950855095
//             ],
//             [
//                 2.125302295469826,
//                 0.6808326703792098
//             ],
//             [
//                 2.12,
//                 0.6808326703792098
//             ],
//             [
//                 2.1146977045301742,
//                 0.6808326703792098
//             ],
//             [
//                 2.1096071534588376,
//                 0.6787240950855095
//             ],
//             [
//                 2.105857864376269,
//                 0.6749748060029408
//             ],
//             [
//                 2.1021085752937005,
//                 0.671225516920372
//             ],
//             [
//                 2.1,
//                 0.6661349658490359
//             ],
//             [
//                 2.1,
//                 0.6608326703792098
//             ],
//             [
//                 2.10001,
//                 0.6608326703792098
//             ],
//             [
//                 2.10001,
//                 0.666132314701301
//             ],
//             [
//                 2.1021175210060536,
//                 0.6712203204971015
//             ],
//             [
//                 2.105864935444081,
//                 0.6749677349351288
//             ],
//             [
//                 2.1096123498821084,
//                 0.6787151493731564
//             ],
//             [
//                 2.114700355677909,
//                 0.6808226703792098
//             ],
//             [
//                 2.12,
//                 0.6808226703792098
//             ],
//             [
//                 2.1252996443220913,
//                 0.6808226703792098
//             ],
//             [
//                 2.1303876501178918,
//                 0.6787151493731564
//             ],
//             [
//                 2.1341350645559194,
//                 0.6749677349351288
//             ],
//             [
//                 2.1378824789939466,
//                 0.6712203204971015
//             ],
//             [
//                 2.13999,
//                 0.666132314701301
//             ],
//             [
//                 2.13999,
//                 0.6608326703792098
//             ]
//         ],
//         "data108": [
//             [
//                 2.1,
//                 0.4732226632984482
//             ],
//             [
//                 2.1,
//                 0.4679203678286221
//             ],
//             [
//                 2.1021085752937005,
//                 0.46282981675728596
//             ],
//             [
//                 2.105857864376269,
//                 0.45908052767471724
//             ],
//             [
//                 2.1096071534588376,
//                 0.4553312385921485
//             ],
//             [
//                 2.1146977045301742,
//                 0.4532226632984482
//             ],
//             [
//                 2.12,
//                 0.4532226632984482
//             ],
//             [
//                 2.125302295469826,
//                 0.4532226632984482
//             ],
//             [
//                 2.1303928465411626,
//                 0.4553312385921485
//             ],
//             [
//                 2.134142135623731,
//                 0.45908052767471724
//             ],
//             [
//                 2.1378914247062997,
//                 0.46282981675728596
//             ],
//             [
//                 2.14,
//                 0.4679203678286221
//             ],
//             [
//                 2.14,
//                 0.4732226632984482
//             ],
//             [
//                 2.1300000000000003,
//                 0.4732226632984482
//             ],
//             [
//                 2.1300000000000003,
//                 0.47057151556353516
//             ],
//             [
//                 2.12894571235315,
//                 0.4680262400278671
//             ],
//             [
//                 2.1270710678118654,
//                 0.4661515954865827
//             ],
//             [
//                 2.125196423270581,
//                 0.46427695094529836
//             ],
//             [
//                 2.122651147734913,
//                 0.4632226632984482
//             ],
//             [
//                 2.12,
//                 0.4632226632984482
//             ],
//             [
//                 2.117348852265087,
//                 0.4632226632984482
//             ],
//             [
//                 2.114803576729419,
//                 0.46427695094529836
//             ],
//             [
//                 2.112928932188135,
//                 0.4661515954865827
//             ],
//             [
//                 2.11105428764685,
//                 0.4680262400278671
//             ],
//             [
//                 2.11,
//                 0.47057151556353516
//             ],
//             [
//                 2.11,
//                 0.4732226632984482
//             ]
//         ],
//         "data109": [
//             [
//                 2.14,
//                 0.4732226632984482
//             ],
//             [
//                 2.14,
//                 0.4785249587682743
//             ],
//             [
//                 2.1378914247062997,
//                 0.48361550983961044
//             ],
//             [
//                 2.134142135623731,
//                 0.48736479892217915
//             ],
//             [
//                 2.1303928465411626,
//                 0.4911140880047479
//             ],
//             [
//                 2.125302295469826,
//                 0.4932226632984482
//             ],
//             [
//                 2.12,
//                 0.4932226632984482
//             ],
//             [
//                 2.1146977045301742,
//                 0.4932226632984482
//             ],
//             [
//                 2.1096071534588376,
//                 0.4911140880047479
//             ],
//             [
//                 2.105857864376269,
//                 0.48736479892217915
//             ],
//             [
//                 2.1021085752937005,
//                 0.48361550983961044
//             ],
//             [
//                 2.1,
//                 0.4785249587682743
//             ],
//             [
//                 2.1,
//                 0.4732226632984482
//             ],
//             [
//                 2.11,
//                 0.4732226632984482
//             ],
//             [
//                 2.11,
//                 0.47587381103336124
//             ],
//             [
//                 2.11105428764685,
//                 0.4784190865690293
//             ],
//             [
//                 2.112928932188135,
//                 0.4802937311103137
//             ],
//             [
//                 2.114803576729419,
//                 0.48216837565159804
//             ],
//             [
//                 2.117348852265087,
//                 0.4832226632984482
//             ],
//             [
//                 2.12,
//                 0.4832226632984482
//             ],
//             [
//                 2.122651147734913,
//                 0.4832226632984482
//             ],
//             [
//                 2.125196423270581,
//                 0.48216837565159804
//             ],
//             [
//                 2.1270710678118654,
//                 0.4802937311103137
//             ],
//             [
//                 2.12894571235315,
//                 0.4784190865690293
//             ],
//             [
//                 2.1300000000000003,
//                 0.47587381103336124
//             ],
//             [
//                 2.1300000000000003,
//                 0.4732226632984482
//             ]
//         ],
//         "data110": [
//             [
//                 2.2,
//                 0.6147971360381862,
//                 0.43715837273998526,
//                 0.4193944964101652
//             ],
//             [
//                 2.24,
//                 0.6147971360381862,
//                 0.43715837273998526,
//                 0.4193944964101652
//             ],
//             [
//                 2.24,
//                 0.43715837273998526,
//                 0.4193944964101652,
//                 0.09999999999999998
//             ],
//             [
//                 2.2,
//                 0.43715837273998526,
//                 0.4193944964101652,
//                 0.09999999999999998
//             ]
//         ],
//         "data111": [
//             [
//                 2.24,
//                 0.6147971360381862
//             ],
//             [
//                 2.24,
//                 0.6200994315080123
//             ],
//             [
//                 2.2378914247062998,
//                 0.6251899825793484
//             ],
//             [
//                 2.234142135623731,
//                 0.6289392716619172
//             ],
//             [
//                 2.2303928465411627,
//                 0.6326885607444859
//             ],
//             [
//                 2.225302295469826,
//                 0.6347971360381862
//             ],
//             [
//                 2.22,
//                 0.6347971360381862
//             ],
//             [
//                 2.2146977045301743,
//                 0.6347971360381862
//             ],
//             [
//                 2.2096071534588377,
//                 0.6326885607444859
//             ],
//             [
//                 2.205857864376269,
//                 0.6289392716619172
//             ],
//             [
//                 2.2021085752937006,
//                 0.6251899825793484
//             ],
//             [
//                 2.2,
//                 0.6200994315080123
//             ],
//             [
//                 2.2,
//                 0.6147971360381862
//             ],
//             [
//                 2.2000100000000002,
//                 0.6147971360381862
//             ],
//             [
//                 2.2000100000000002,
//                 0.6200967803602774
//             ],
//             [
//                 2.2021175210060537,
//                 0.6251847861560779
//             ],
//             [
//                 2.205864935444081,
//                 0.6289322005941053
//             ],
//             [
//                 2.2096123498821085,
//                 0.6326796150321328
//             ],
//             [
//                 2.214700355677909,
//                 0.6347871360381863
//             ],
//             [
//                 2.22,
//                 0.6347871360381863
//             ],
//             [
//                 2.2252996443220914,
//                 0.6347871360381863
//             ],
//             [
//                 2.230387650117892,
//                 0.6326796150321328
//             ],
//             [
//                 2.2341350645559195,
//                 0.6289322005941053
//             ],
//             [
//                 2.2378824789939467,
//                 0.6251847861560779
//             ],
//             [
//                 2.23999,
//                 0.6200967803602774
//             ],
//             [
//                 2.23999,
//                 0.6147971360381862
//             ]
//         ],
//         "data112": [
//             [
//                 2.2,
//                 0.4246697942980873
//             ],
//             [
//                 2.2,
//                 0.4193674988282613
//             ],
//             [
//                 2.2021085752937006,
//                 0.4142769477569251
//             ],
//             [
//                 2.205857864376269,
//                 0.41052765867435637
//             ],
//             [
//                 2.2096071534588377,
//                 0.40677836959178765
//             ],
//             [
//                 2.2146977045301743,
//                 0.4046697942980873
//             ],
//             [
//                 2.22,
//                 0.4046697942980873
//             ],
//             [
//                 2.225302295469826,
//                 0.4046697942980873
//             ],
//             [
//                 2.2303928465411627,
//                 0.40677836959178765
//             ],
//             [
//                 2.234142135623731,
//                 0.41052765867435637
//             ],
//             [
//                 2.2378914247062998,
//                 0.4142769477569251
//             ],
//             [
//                 2.24,
//                 0.41936749882826124
//             ],
//             [
//                 2.24,
//                 0.4246697942980873
//             ],
//             [
//                 2.2300000000000004,
//                 0.4246697942980873
//             ],
//             [
//                 2.2300000000000004,
//                 0.4220186465631743
//             ],
//             [
//                 2.22894571235315,
//                 0.4194733710275062
//             ],
//             [
//                 2.2270710678118655,
//                 0.4175987264862218
//             ],
//             [
//                 2.225196423270581,
//                 0.4157240819449375
//             ],
//             [
//                 2.222651147734913,
//                 0.4146697942980873
//             ],
//             [
//                 2.22,
//                 0.4146697942980873
//             ],
//             [
//                 2.2173488522650873,
//                 0.4146697942980873
//             ],
//             [
//                 2.214803576729419,
//                 0.4157240819449375
//             ],
//             [
//                 2.212928932188135,
//                 0.4175987264862218
//             ],
//             [
//                 2.21105428764685,
//                 0.4194733710275062
//             ],
//             [
//                 2.21,
//                 0.4220186465631743
//             ],
//             [
//                 2.21,
//                 0.4246697942980873
//             ]
//         ],
//         "data113": [
//             [
//                 2.24,
//                 0.4246697942980873
//             ],
//             [
//                 2.24,
//                 0.4299720897679134
//             ],
//             [
//                 2.2378914247062998,
//                 0.43506264083924956
//             ],
//             [
//                 2.234142135623731,
//                 0.4388119299218183
//             ],
//             [
//                 2.2303928465411627,
//                 0.442561219004387
//             ],
//             [
//                 2.225302295469826,
//                 0.44466979429808734
//             ],
//             [
//                 2.22,
//                 0.44466979429808734
//             ],
//             [
//                 2.2146977045301743,
//                 0.44466979429808734
//             ],
//             [
//                 2.2096071534588377,
//                 0.442561219004387
//             ],
//             [
//                 2.205857864376269,
//                 0.4388119299218183
//             ],
//             [
//                 2.2021085752937006,
//                 0.43506264083924956
//             ],
//             [
//                 2.2,
//                 0.4299720897679134
//             ],
//             [
//                 2.2,
//                 0.4246697942980873
//             ],
//             [
//                 2.21,
//                 0.4246697942980873
//             ],
//             [
//                 2.21,
//                 0.42732094203300036
//             ],
//             [
//                 2.21105428764685,
//                 0.42986621756866844
//             ],
//             [
//                 2.212928932188135,
//                 0.4317408621099528
//             ],
//             [
//                 2.214803576729419,
//                 0.43361550665123716
//             ],
//             [
//                 2.2173488522650873,
//                 0.43466979429808733
//             ],
//             [
//                 2.22,
//                 0.43466979429808733
//             ],
//             [
//                 2.222651147734913,
//                 0.43466979429808733
//             ],
//             [
//                 2.225196423270581,
//                 0.43361550665123716
//             ],
//             [
//                 2.2270710678118655,
//                 0.4317408621099528
//             ],
//             [
//                 2.22894571235315,
//                 0.42986621756866844
//             ],
//             [
//                 2.2300000000000004,
//                 0.42732094203300036
//             ],
//             [
//                 2.2300000000000004,
//                 0.4246697942980873
//             ]
//         ]
//     },
//     "id": "el757408132560497111968",
//     "plugins": [
//         {
//             "type": "reset"
//         },
//         {
//             "type": "zoom",
//             "button": true,
//             "enabled": false
//         },
//         {
//             "type": "boxzoom",
//             "button": true,
//             "enabled": false
//         }
//     ]
// }


function fittedIdeogram(figure, width) {
    const baseWidth = Number(figure.width) || width;
    const baseHeight = Number(figure.height) || 500;
    const height = Math.max(280, Math.min(560, Math.round(baseHeight * (width / baseWidth))));
    return { ...figure, width, height };
}

const KarioplotIdeogram = (props) => {
    const plotRef = useRef(null);
    const plotId = "karioplot-ideogram-figure";
    const sourceRef = useRef(null);
    const [plotGraph, setPlotGraph] = useState(null);

    useEffect(() => {
        const node = plotRef.current;
        if (!node) return undefined;
        let frame = 0;
        const fit = () => {
            const width = Math.floor(node.clientWidth);
            if (!props.karioplotIdeo || width < 80) return;
            setPlotGraph((current) => {
                if (sourceRef.current === props.karioplotIdeo && current && Math.abs((current.width || 0) - width) < 4) {
                    return current;
                }
                return fittedIdeogram(props.karioplotIdeo, width);
            });
            sourceRef.current = props.karioplotIdeo;
        };
        frame = window.requestAnimationFrame(fit);
        const observer = new ResizeObserver(() => {
            window.cancelAnimationFrame(frame);
            frame = window.requestAnimationFrame(fit);
        });
        observer.observe(node);
        return () => {
            window.cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [props.karioplotIdeo]);


    useEffect(() => {
        // Clear the plot area before drawing the new plot
        const plotContainer = document.getElementById(plotId);
        if (!plotGraph) return;
        if (plotContainer) {
            plotContainer.innerHTML = '';
        }

        if (plotRef.current) {
            mpld3.draw_figure(plotId, plotGraph);

            // setTimeout(() => {
            //     const svg = plotContainer.querySelector('svg');
            //     if (svg) {
            //       svg.style.background = isDarkTheme() ? '#2d2c2b' : '#ffffff';
            //     }
            
            //     const axisTexts = plotContainer.querySelectorAll('.mpld3-axis text');
            //     axisTexts.forEach(text => {
            //       text.style.color = isDarkTheme() ? '#cfcfcf' : '#000000'; 
            //     });
            
            //     const ticks = plotContainer.querySelectorAll('.mpld3-axis path, .mpld3-axis line');
            //     ticks.forEach(tick => {
            //       tick.style.stroke = isDarkTheme() ? '#888' : '#000';
            //     });
            // }, 0);
        }
    }, [plotGraph]);

    return <div id={plotId} ref={plotRef}></div>;
};

export default KarioplotIdeogram;
