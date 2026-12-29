---
title: 'Input and Output Configuration'
slug: '/schnittstellen/ein-und-ausgaenge'
description: 'Configuring inputs and outputs'
sidebar_label: 'Inputs and outputs'
---
<Menueweg>Monitor → Dashboard → Device → Settings (gear icon)</Menueweg>

## Configuring inputs and outputs

<div className="row">
<div className="col col--6">

The smart-me meters have one or more outputs, which can be used as a pulse output or as a potential-free contact.  By default, the S0\_0 output is defined as a pulse output and S1 as a digital relay output with the name "Relay" (Relais).

</div>
<div className="col col--6 bild--mitte">

![Input and Output Configuration – Figure 1](/img/schnittstellen-ein-und-ausgaenge/01.png)

</div>
</div>

### What does potential-free mean?

Potential-free means that the contact is electrically isolated from the rest of the meter and supplies **no voltage** itself. The voltage must always come from an external source, for the outputs as well as for the input.

- **Outputs (S0\_0 and S1):** They work like a switch. They open or close a circuit that you supply with voltage yourself.

- **Input (E1):** It detects whether a voltage is present. Simply connecting a switch between "+" and "-" is therefore not enough; a voltage source is also required.

What matters is the voltage difference between "+" and "-", not the voltage at a single terminal. Example for an input that requires 12 V DC:

| Terminal "+" | Terminal "-" | Difference | Signal is detected |
| --- | --- | --- | --- |
| 12 V | 0 V | 12 V | Yes |
| 112 V | 100 V | 12 V | Yes |
| 12 V | not connected | none | No |

Both terminals must therefore always be wired. The row with 112 V is for explanation only. In practice, "-" is connected to GND for DC voltage and to the neutral conductor for 230 VAC.

### External wiring of the inputs and outputs

Controlling E1 with a tariff signal or load shedding

![Input and Output Configuration – Figure 2](/img/schnittstellen-ein-und-ausgaenge/02_EN.png)

Circuits for switching on and off with Telstar (S1 and S0) are to be wired identically

![Input and Output Configuration – Figure 3](/img/schnittstellen-ein-und-ausgaenge/03_EN.png)

### Pulse output

It is possible to configure the output as a pulse output. You can choose between reactive and active energy.

Note: It is not possible to distinguish between consumption and feed-in. The absolute value is always output.

### Configuration as a potential-free contact

If the output is defined as a potential-free contact, any devices can be controlled via the smart-me Cloud. They can be controlled manually (on/off) or automatically via [event actions](/konfiguration/wenndann-aktionen/ereignisaktionen) or [if/then actions](/konfiguration/wenndann-aktionen).

1.  Log in to the [smart-me website](https://web.smart-me.com/login/) or the smart-me app

2.  Select a meter and click "Edit" (Editieren).

3.  Under "Outputs" (Ausgänge), select the desired output and configure it as a "Digital output" (Digitaler Ausgang)

    - You can give the output any name you like.

    - You can define an action to be executed if the meter loses its connection to the smart-me Cloud.


NOTE:
S1 can also be hidden from the view by switching it to pulse output if it is not used as a digital output.
In the tenant view, these cannot be activated or deactivated, even if they are visible there.

![Input and Output Configuration – Figure 4](/img/schnittstellen-ein-und-ausgaenge/04_EN.png)

### Online view when commissioning a Telstar 80A or CT

![Input and Output Configuration – Figure 5](/img/schnittstellen-ein-und-ausgaenge/05_EN.png)

### Online view after activating S0\_0 as a digital output

![Input and Output Configuration – Figure 6](/img/schnittstellen-ein-und-ausgaenge/06_EN.png)

### Wiring the outputs

Observe the maximum voltage, current and power values of the respective outputs. In simplified terms, each of the potential-free outputs can be regarded as an unconnected switch. For it to function, a circuit must be made possible from high to low potential.

The outputs do not provide any voltage levels themselves, so a voltage source must be connected upstream.

For 230V AC circuits:

- 230 VAC to the "+" contact of S1

- Wire the "-" contact of S1 to the external circuit input "+".

- Finally, connect the "-" of the external circuit to the neutral conductor. (No resistive load needs to be connected)


For DC circuits:

- from + VDC to the "+" contact of S1

- Wire the "-" contact of S1 to the external circuit input "+".

- Finally, connect the "-" of the external circuit to GND.


![Input and Output Configuration – Figure 7](/img/schnittstellen-ein-und-ausgaenge/07.png)

\*Depending on the device type

![Input and Output Configuration – Figure 8](/img/schnittstellen-ein-und-ausgaenge/08.png)

## Configuring the input

The smart-me meters have a digital input that can be used as a tariff input or as a normal digital input. By default, this input is defined as a tariff input. If the input is configured as a digital input, it can be used as an event to control other devices or trigger alarms.  If the input is defined as a tariff input, metering switches from tariff 1 to tariff 2 when a voltage is applied.

Exception: The [Nimbus 100A](/produkte/nimbus-100a) does not have a digital input.

### Configuration as a digital input

To configure an input as a digital input, proceed as follows:

1.  Log in to the [smart-me website](https://web.smart-me.com/login/) or the smart-me app.

2.  Select a meter and click "Edit" (Editieren).

3.  Under "Inputs and outputs" (Eingänge und Ausgänge), configure the input as a "Digital input" (Digitaler Eingang)

    - You can give the input any name you like.

    - You can define a text to be displayed when the input is "On" (Ein) or "Off" (Aus).

4.  You will now see the digital input and its status in the smart-me app and on the smart-me web portal.


### Using the digital input for control functions

You can use the digital input to switch other devices or send alarms. To do this, the if event "Switching state" (Schaltzustand) can be defined under [if/then actions](/konfiguration/wenndann-aktionen/ereignisaktionen).

### Wiring the connection

To switch the potential-free contact, an external voltage and potential (e.g. neutral conductor) must be applied. The respective voltage values can be found in the technical data of the individual products. 

Logic:
1 (High) = voltage from data sheet
0 (Low) = 0 volts

Note: With DC voltage, the polarity (E1+/E1-) must be observed, whereas it is irrelevant with AC voltage.
