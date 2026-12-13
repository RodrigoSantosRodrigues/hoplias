import React, { useEffect, useRef } from 'react';
import * as mpld3 from 'mpld3';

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
//                 -12000.0,
//                 1572000.0
//             ],
//             "ylim": [
//                 0.09499999999999997,
//                 6.805000000000001
//             ],
//             "xdomain": [
//                 -12000.0,
//                 1572000.0
//             ],
//             "ydomain": [
//                 0.09499999999999997,
//                 6.805000000000001
//             ],
//             "xscale": "linear",
//             "yscale": "linear",
//             "axes": [
//                 {
//                     "position": "bottom",
//                     "nticks": 0,
//                     "tickvalues": [],
//                     "tickformat_formatter": "",
//                     "tickformat": "",
//                     "scale": "linear",
//                     "fontsize": null,
//                     "grid": {
//                         "gridOn": false
//                     },
//                     "visible": true
//                 },
//                 {
//                     "position": "left",
//                     "nticks": 16,
//                     "tickvalues": [
//                         0.45,
//                         0.8500000000000001,
//                         1.2500000000000002,
//                         1.6500000000000001,
//                         2.05,
//                         2.4499999999999997,
//                         2.8499999999999996,
//                         3.2499999999999996,
//                         3.6499999999999995,
//                         4.05,
//                         4.449999999999999,
//                         4.85,
//                         5.25,
//                         5.65,
//                         6.050000000000001,
//                         6.450000000000001
//                     ],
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
//             "id": "el737440138623313204496",
//             "lines": [],
//             "paths": [],
//             "markers": [],
//             "texts": [
//                 {
//                     "text": "85000 bp",
//                     "position": [
//                         107500.0,
//                         0.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623301827504"
//                 },
//                 {
//                     "text": "600000 bp",
//                     "position": [
//                         450000.0,
//                         0.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623301827408"
//                 },
//                 {
//                     "text": "550000 bp",
//                     "position": [
//                         1025000.0,
//                         0.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623301827792"
//                 },
//                 {
//                     "text": "200000 bp",
//                     "position": [
//                         1400000.0,
//                         0.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623301828032"
//                 },
//                 {
//                     "text": "125000 bp",
//                     "position": [
//                         152500.0,
//                         0.9
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302173648"
//                 },
//                 {
//                     "text": "735000 bp",
//                     "position": [
//                         582500.0,
//                         0.9
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302173552"
//                 },
//                 {
//                     "text": "550000 bp",
//                     "position": [
//                         1225000.0,
//                         0.9
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302173936"
//                 },
//                 {
//                     "text": "93000 bp",
//                     "position": [
//                         106500.0,
//                         1.3000000000000003
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302175472"
//                 },
//                 {
//                     "text": "292000 bp",
//                     "position": [
//                         299000.0,
//                         1.3000000000000003
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302175376"
//                 },
//                 {
//                     "text": "100000 bp",
//                     "position": [
//                         495000.0,
//                         1.3000000000000003
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302175760"
//                 },
//                 {
//                     "text": "855000 bp",
//                     "position": [
//                         972500.0,
//                         1.3000000000000003
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302176000"
//                 },
//                 {
//                     "text": "197000 bp",
//                     "position": [
//                         181500.0,
//                         1.7000000000000002
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302177440"
//                 },
//                 {
//                     "text": "420000 bp",
//                     "position": [
//                         490000.0,
//                         1.7000000000000002
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302177344"
//                 },
//                 {
//                     "text": "125000 bp",
//                     "position": [
//                         152500.0,
//                         2.1
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302178976"
//                 },
//                 {
//                     "text": "735000 bp",
//                     "position": [
//                         582500.0,
//                         2.1
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302178880"
//                 },
//                 {
//                     "text": "550000 bp",
//                     "position": [
//                         1225000.0,
//                         2.1
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302179264"
//                 },
//                 {
//                     "text": "93000 bp",
//                     "position": [
//                         106500.0,
//                         2.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302180800"
//                 },
//                 {
//                     "text": "292000 bp",
//                     "position": [
//                         299000.0,
//                         2.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302180704"
//                 },
//                 {
//                     "text": "100000 bp",
//                     "position": [
//                         495000.0,
//                         2.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302181088"
//                 },
//                 {
//                     "text": "855000 bp",
//                     "position": [
//                         972500.0,
//                         2.5
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302181328"
//                 },
//                 {
//                     "text": "197000 bp",
//                     "position": [
//                         181500.0,
//                         2.9
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302182768"
//                 },
//                 {
//                     "text": "420000 bp",
//                     "position": [
//                         490000.0,
//                         2.9
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302182672"
//                 },
//                 {
//                     "text": "125000 bp",
//                     "position": [
//                         152500.0,
//                         3.3
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302184304"
//                 },
//                 {
//                     "text": "735000 bp",
//                     "position": [
//                         582500.0,
//                         3.3
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302184208"
//                 },
//                 {
//                     "text": "550000 bp",
//                     "position": [
//                         1225000.0,
//                         3.3
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302184592"
//                 },
//                 {
//                     "text": "93000 bp",
//                     "position": [
//                         106500.0,
//                         3.6999999999999997
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302186128"
//                 },
//                 {
//                     "text": "292000 bp",
//                     "position": [
//                         299000.0,
//                         3.6999999999999997
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302186032"
//                 },
//                 {
//                     "text": "100000 bp",
//                     "position": [
//                         495000.0,
//                         3.6999999999999997
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302186416"
//                 },
//                 {
//                     "text": "855000 bp",
//                     "position": [
//                         972500.0,
//                         3.6999999999999997
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302186656"
//                 },
//                 {
//                     "text": "197000 bp",
//                     "position": [
//                         181500.0,
//                         4.1
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302188096"
//                 },
//                 {
//                     "text": "420000 bp",
//                     "position": [
//                         490000.0,
//                         4.1
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302188000"
//                 },
//                 {
//                     "text": "125000 bp",
//                     "position": [
//                         152500.0,
//                         4.499999999999999
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302337152"
//                 },
//                 {
//                     "text": "735000 bp",
//                     "position": [
//                         582500.0,
//                         4.499999999999999
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302337056"
//                 },
//                 {
//                     "text": "550000 bp",
//                     "position": [
//                         1225000.0,
//                         4.499999999999999
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302337440"
//                 },
//                 {
//                     "text": "93000 bp",
//                     "position": [
//                         106500.0,
//                         4.8999999999999995
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302338976"
//                 },
//                 {
//                     "text": "292000 bp",
//                     "position": [
//                         299000.0,
//                         4.8999999999999995
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302338880"
//                 },
//                 {
//                     "text": "100000 bp",
//                     "position": [
//                         495000.0,
//                         4.8999999999999995
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302339264"
//                 },
//                 {
//                     "text": "855000 bp",
//                     "position": [
//                         972500.0,
//                         4.8999999999999995
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302339504"
//                 },
//                 {
//                     "text": "197000 bp",
//                     "position": [
//                         181500.0,
//                         5.3
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302340944"
//                 },
//                 {
//                     "text": "420000 bp",
//                     "position": [
//                         490000.0,
//                         5.3
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302340848"
//                 },
//                 {
//                     "text": "125000 bp",
//                     "position": [
//                         152500.0,
//                         5.7
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302342480"
//                 },
//                 {
//                     "text": "735000 bp",
//                     "position": [
//                         582500.0,
//                         5.7
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302342384"
//                 },
//                 {
//                     "text": "550000 bp",
//                     "position": [
//                         1225000.0,
//                         5.7
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302342768"
//                 },
//                 {
//                     "text": "93000 bp",
//                     "position": [
//                         106500.0,
//                         6.1000000000000005
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302344304"
//                 },
//                 {
//                     "text": "292000 bp",
//                     "position": [
//                         299000.0,
//                         6.1000000000000005
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302344208"
//                 },
//                 {
//                     "text": "100000 bp",
//                     "position": [
//                         495000.0,
//                         6.1000000000000005
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302344592"
//                 },
//                 {
//                     "text": "855000 bp",
//                     "position": [
//                         972500.0,
//                         6.1000000000000005
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302344832"
//                 },
//                 {
//                     "text": "197000 bp",
//                     "position": [
//                         181500.0,
//                         6.500000000000001
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302346272"
//                 },
//                 {
//                     "text": "420000 bp",
//                     "position": [
//                         490000.0,
//                         6.500000000000001
//                     ],
//                     "coordinates": "data",
//                     "h_anchor": "start",
//                     "v_baseline": "auto",
//                     "rotation": -0.0,
//                     "fontsize": 10.0,
//                     "color": "#000000",
//                     "alpha": 1,
//                     "zorder": 3,
//                     "id": "el737440138623302346176"
//                 },
//                 {
//                     "text": "Chromosomes",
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
//                     "id": "el737440138623301817328"
//                 }
//             ],
//             "collections": [
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 1,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     65000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     65000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     150000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     150000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     65000.0,
//                                     0.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     150000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     150000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     750000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     750000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     150000.0,
//                                     0.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     750000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     750000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     1300000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     1300000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     750000.0,
//                                     0.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     1300000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     1300000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     1500000.0,
//                                     0.5
//                                 ],
//                                 [
//                                     1500000.0,
//                                     0.4
//                                 ],
//                                 [
//                                     1300000.0,
//                                     0.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#000000",
//                         "#0000FF"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623301826160"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     90000.0,
//                                     0.8
//                                 ],
//                                 [
//                                     90000.0,
//                                     0.9
//                                 ],
//                                 [
//                                     215000.0,
//                                     0.9
//                                 ],
//                                 [
//                                     215000.0,
//                                     0.8
//                                 ],
//                                 [
//                                     90000.0,
//                                     0.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     215000.0,
//                                     0.8
//                                 ],
//                                 [
//                                     215000.0,
//                                     0.9
//                                 ],
//                                 [
//                                     950000.0,
//                                     0.9
//                                 ],
//                                 [
//                                     950000.0,
//                                     0.8
//                                 ],
//                                 [
//                                     215000.0,
//                                     0.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     950000.0,
//                                     0.8
//                                 ],
//                                 [
//                                     950000.0,
//                                     0.9
//                                 ],
//                                 [
//                                     1500000.0,
//                                     0.9
//                                 ],
//                                 [
//                                     1500000.0,
//                                     0.8
//                                 ],
//                                 [
//                                     950000.0,
//                                     0.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623301826976"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     60000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     60000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     153000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     153000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     60000.0,
//                                     1.2000000000000002
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     153000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     153000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     445000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     445000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     153000.0,
//                                     1.2000000000000002
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     445000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     445000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     545000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     545000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     445000.0,
//                                     1.2000000000000002
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     545000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     545000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     1400000.0,
//                                     1.3000000000000003
//                                 ],
//                                 [
//                                     1400000.0,
//                                     1.2000000000000002
//                                 ],
//                                 [
//                                     545000.0,
//                                     1.2000000000000002
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#FFA500",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302173264"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     83000.0,
//                                     1.6
//                                 ],
//                                 [
//                                     83000.0,
//                                     1.7000000000000002
//                                 ],
//                                 [
//                                     280000.0,
//                                     1.7000000000000002
//                                 ],
//                                 [
//                                     280000.0,
//                                     1.6
//                                 ],
//                                 [
//                                     83000.0,
//                                     1.6
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     280000.0,
//                                     1.6
//                                 ],
//                                 [
//                                     280000.0,
//                                     1.7000000000000002
//                                 ],
//                                 [
//                                     700000.0,
//                                     1.7000000000000002
//                                 ],
//                                 [
//                                     700000.0,
//                                     1.6
//                                 ],
//                                 [
//                                     280000.0,
//                                     1.6
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302175040"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     90000.0,
//                                     2.0
//                                 ],
//                                 [
//                                     90000.0,
//                                     2.1
//                                 ],
//                                 [
//                                     215000.0,
//                                     2.1
//                                 ],
//                                 [
//                                     215000.0,
//                                     2.0
//                                 ],
//                                 [
//                                     90000.0,
//                                     2.0
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     215000.0,
//                                     2.0
//                                 ],
//                                 [
//                                     215000.0,
//                                     2.1
//                                 ],
//                                 [
//                                     950000.0,
//                                     2.1
//                                 ],
//                                 [
//                                     950000.0,
//                                     2.0
//                                 ],
//                                 [
//                                     215000.0,
//                                     2.0
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     950000.0,
//                                     2.0
//                                 ],
//                                 [
//                                     950000.0,
//                                     2.1
//                                 ],
//                                 [
//                                     1500000.0,
//                                     2.1
//                                 ],
//                                 [
//                                     1500000.0,
//                                     2.0
//                                 ],
//                                 [
//                                     950000.0,
//                                     2.0
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302177200"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     60000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     60000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     153000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     153000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     60000.0,
//                                     2.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     153000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     153000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     445000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     445000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     153000.0,
//                                     2.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     445000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     445000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     545000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     545000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     445000.0,
//                                     2.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     545000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     545000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     1400000.0,
//                                     2.5
//                                 ],
//                                 [
//                                     1400000.0,
//                                     2.4
//                                 ],
//                                 [
//                                     545000.0,
//                                     2.4
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#FFA500",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302178592"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     83000.0,
//                                     2.8
//                                 ],
//                                 [
//                                     83000.0,
//                                     2.9
//                                 ],
//                                 [
//                                     280000.0,
//                                     2.9
//                                 ],
//                                 [
//                                     280000.0,
//                                     2.8
//                                 ],
//                                 [
//                                     83000.0,
//                                     2.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     280000.0,
//                                     2.8
//                                 ],
//                                 [
//                                     280000.0,
//                                     2.9
//                                 ],
//                                 [
//                                     700000.0,
//                                     2.9
//                                 ],
//                                 [
//                                     700000.0,
//                                     2.8
//                                 ],
//                                 [
//                                     280000.0,
//                                     2.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302180368"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     90000.0,
//                                     3.1999999999999997
//                                 ],
//                                 [
//                                     90000.0,
//                                     3.3
//                                 ],
//                                 [
//                                     215000.0,
//                                     3.3
//                                 ],
//                                 [
//                                     215000.0,
//                                     3.1999999999999997
//                                 ],
//                                 [
//                                     90000.0,
//                                     3.1999999999999997
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     215000.0,
//                                     3.1999999999999997
//                                 ],
//                                 [
//                                     215000.0,
//                                     3.3
//                                 ],
//                                 [
//                                     950000.0,
//                                     3.3
//                                 ],
//                                 [
//                                     950000.0,
//                                     3.1999999999999997
//                                 ],
//                                 [
//                                     215000.0,
//                                     3.1999999999999997
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     950000.0,
//                                     3.1999999999999997
//                                 ],
//                                 [
//                                     950000.0,
//                                     3.3
//                                 ],
//                                 [
//                                     1500000.0,
//                                     3.3
//                                 ],
//                                 [
//                                     1500000.0,
//                                     3.1999999999999997
//                                 ],
//                                 [
//                                     950000.0,
//                                     3.1999999999999997
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302182528"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     60000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     60000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     153000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     153000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     60000.0,
//                                     3.5999999999999996
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     153000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     153000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     445000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     445000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     153000.0,
//                                     3.5999999999999996
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     445000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     445000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     545000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     545000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     445000.0,
//                                     3.5999999999999996
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     545000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     545000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     1400000.0,
//                                     3.6999999999999997
//                                 ],
//                                 [
//                                     1400000.0,
//                                     3.5999999999999996
//                                 ],
//                                 [
//                                     545000.0,
//                                     3.5999999999999996
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#FFA500",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302183920"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     83000.0,
//                                     3.9999999999999996
//                                 ],
//                                 [
//                                     83000.0,
//                                     4.1
//                                 ],
//                                 [
//                                     280000.0,
//                                     4.1
//                                 ],
//                                 [
//                                     280000.0,
//                                     3.9999999999999996
//                                 ],
//                                 [
//                                     83000.0,
//                                     3.9999999999999996
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     280000.0,
//                                     3.9999999999999996
//                                 ],
//                                 [
//                                     280000.0,
//                                     4.1
//                                 ],
//                                 [
//                                     700000.0,
//                                     4.1
//                                 ],
//                                 [
//                                     700000.0,
//                                     3.9999999999999996
//                                 ],
//                                 [
//                                     280000.0,
//                                     3.9999999999999996
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302185696"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     90000.0,
//                                     4.3999999999999995
//                                 ],
//                                 [
//                                     90000.0,
//                                     4.499999999999999
//                                 ],
//                                 [
//                                     215000.0,
//                                     4.499999999999999
//                                 ],
//                                 [
//                                     215000.0,
//                                     4.3999999999999995
//                                 ],
//                                 [
//                                     90000.0,
//                                     4.3999999999999995
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     215000.0,
//                                     4.3999999999999995
//                                 ],
//                                 [
//                                     215000.0,
//                                     4.499999999999999
//                                 ],
//                                 [
//                                     950000.0,
//                                     4.499999999999999
//                                 ],
//                                 [
//                                     950000.0,
//                                     4.3999999999999995
//                                 ],
//                                 [
//                                     215000.0,
//                                     4.3999999999999995
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     950000.0,
//                                     4.3999999999999995
//                                 ],
//                                 [
//                                     950000.0,
//                                     4.499999999999999
//                                 ],
//                                 [
//                                     1500000.0,
//                                     4.499999999999999
//                                 ],
//                                 [
//                                     1500000.0,
//                                     4.3999999999999995
//                                 ],
//                                 [
//                                     950000.0,
//                                     4.3999999999999995
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302187856"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     60000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     60000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     153000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     153000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     60000.0,
//                                     4.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     153000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     153000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     445000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     445000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     153000.0,
//                                     4.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     445000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     445000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     545000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     545000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     445000.0,
//                                     4.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     545000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     545000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     1400000.0,
//                                     4.8999999999999995
//                                 ],
//                                 [
//                                     1400000.0,
//                                     4.8
//                                 ],
//                                 [
//                                     545000.0,
//                                     4.8
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#FFA500",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302336768"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     83000.0,
//                                     5.2
//                                 ],
//                                 [
//                                     83000.0,
//                                     5.3
//                                 ],
//                                 [
//                                     280000.0,
//                                     5.3
//                                 ],
//                                 [
//                                     280000.0,
//                                     5.2
//                                 ],
//                                 [
//                                     83000.0,
//                                     5.2
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     280000.0,
//                                     5.2
//                                 ],
//                                 [
//                                     280000.0,
//                                     5.3
//                                 ],
//                                 [
//                                     700000.0,
//                                     5.3
//                                 ],
//                                 [
//                                     700000.0,
//                                     5.2
//                                 ],
//                                 [
//                                     280000.0,
//                                     5.2
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302338544"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     90000.0,
//                                     5.6000000000000005
//                                 ],
//                                 [
//                                     90000.0,
//                                     5.7
//                                 ],
//                                 [
//                                     215000.0,
//                                     5.7
//                                 ],
//                                 [
//                                     215000.0,
//                                     5.6000000000000005
//                                 ],
//                                 [
//                                     90000.0,
//                                     5.6000000000000005
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     215000.0,
//                                     5.6000000000000005
//                                 ],
//                                 [
//                                     215000.0,
//                                     5.7
//                                 ],
//                                 [
//                                     950000.0,
//                                     5.7
//                                 ],
//                                 [
//                                     950000.0,
//                                     5.6000000000000005
//                                 ],
//                                 [
//                                     215000.0,
//                                     5.6000000000000005
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     950000.0,
//                                     5.6000000000000005
//                                 ],
//                                 [
//                                     950000.0,
//                                     5.7
//                                 ],
//                                 [
//                                     1500000.0,
//                                     5.7
//                                 ],
//                                 [
//                                     1500000.0,
//                                     5.6000000000000005
//                                 ],
//                                 [
//                                     950000.0,
//                                     5.6000000000000005
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302340704"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     60000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     60000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     153000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     153000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     60000.0,
//                                     6.000000000000001
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     153000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     153000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     445000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     445000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     153000.0,
//                                     6.000000000000001
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     445000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     445000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     545000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     545000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     445000.0,
//                                     6.000000000000001
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     545000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     545000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     1400000.0,
//                                     6.1000000000000005
//                                 ],
//                                 [
//                                     1400000.0,
//                                     6.000000000000001
//                                 ],
//                                 [
//                                     545000.0,
//                                     6.000000000000001
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27",
//                         "#FFA500",
//                         "#000000"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302342096"
//                 },
//                 {
//                     "offsets": "data01",
//                     "xindex": 0,
//                     "yindex": 0,
//                     "paths": [
//                         [
//                             [
//                                 [
//                                     83000.0,
//                                     6.400000000000001
//                                 ],
//                                 [
//                                     83000.0,
//                                     6.500000000000001
//                                 ],
//                                 [
//                                     280000.0,
//                                     6.500000000000001
//                                 ],
//                                 [
//                                     280000.0,
//                                     6.400000000000001
//                                 ],
//                                 [
//                                     83000.0,
//                                     6.400000000000001
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ],
//                         [
//                             [
//                                 [
//                                     280000.0,
//                                     6.400000000000001
//                                 ],
//                                 [
//                                     280000.0,
//                                     6.500000000000001
//                                 ],
//                                 [
//                                     700000.0,
//                                     6.500000000000001
//                                 ],
//                                 [
//                                     700000.0,
//                                     6.400000000000001
//                                 ],
//                                 [
//                                     280000.0,
//                                     6.400000000000001
//                                 ]
//                             ],
//                             [
//                                 "M",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "L",
//                                 "Z"
//                             ]
//                         ]
//                     ],
//                     "pathtransforms": [],
//                     "alphas": [
//                         null
//                     ],
//                     "edgecolors": [],
//                     "facecolors": [
//                         "#000000",
//                         "#D92F27"
//                     ],
//                     "edgewidths": [
//                         1.0
//                     ],
//                     "offsetcoordinates": "display",
//                     "pathcoordinates": "data",
//                     "zorder": 1,
//                     "id": "el737440138623302343872"
//                 }
//             ],
//             "images": [],
//             "sharex": [],
//             "sharey": []
//         }
//     ],
//     "data": {
//         "data01": [
//             [
//                 0.0,
//                 0.0
//             ]
//         ]
//     },
//     "id": "el737440138623313206176",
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

function fittedFigure(figure, width) {
    const baseWidth = Number(figure.width) || width;
    const baseHeight = Number(figure.height) || 400;
    const height = Math.max(240, Math.min(520, Math.round(baseHeight * (width / baseWidth))));
    return { ...figure, width, height };
}

const Karioplot = (props) => {
    const plotRef = useRef(null);
    const plotId = "karioplot-figure";

    useEffect(() => {
        const node = plotRef.current;
        if (!node) return undefined;
        let frame = 0;
        const draw = () => {
            if (!props.karioplot) return;
            const width = Math.floor(node.clientWidth);
            if (width < 80) return;
            node.innerHTML = '';
            mpld3.draw_figure(plotId, fittedFigure(props.karioplot, width));
        };
        frame = window.requestAnimationFrame(draw);
        const observer = new ResizeObserver(() => {
            window.cancelAnimationFrame(frame);
            frame = window.requestAnimationFrame(draw);
        });
        observer.observe(node);
        return () => {
            window.cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [props.karioplot]);

    return <div id={plotId} ref={plotRef}></div>;
};

export default Karioplot;
