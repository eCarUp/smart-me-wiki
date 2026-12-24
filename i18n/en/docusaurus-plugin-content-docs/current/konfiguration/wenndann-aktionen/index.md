---
title: 'If / Then Actions'
slug: '/konfiguration/wenndann-aktionen'
description: 'To use if/then actions, you need a smart-me Limited or Professional licence.'
sidebar_label: 'If / Then Actions'
---
<Menueweg>Automation → If-then actions</Menueweg>

## Requirements

To use if/then actions, you need a smart-me Limited or Professional licence.

To use the if/then action Pico control (Pico Regelung), you need a smart-me Professional licence.

## What IF / THEN actions are used for

- Tariff time basis for dual and multiple tariffs in Billing

- Controls using the meter inputs and outputs 

- Alarms such as connection interruptions and meter standstills


[Define tariff times](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

[IF / THEN boiler control](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung)

[Define alarms](/konfiguration/wenndann-aktionen/alarme)

Automatic controls can be created for every device in the smart-me platform. There are two ways to define such actions. You create either [event actions](/konfiguration/wenndann-aktionen/ereignisaktionen) or if/then actions. This article explains if/then actions.  Compared to event actions, more complex triggers and actions can be defined:

- -   multiple triggers (AND and OR operations) are possible

    - multiple actions are possible

    - a group of meters can be monitored / switched

    - connection monitoring

    - meter standstill


## If/then actions

If/then actions are stored in the cloud and therefore only work if the device in question has a Wi-Fi connection. You can create an unlimited number of if/then actions for all smart-me devices. If/then actions can only be created and edited in the web portal. 

### Procedure

1.  Log in to our [website](https://web.smart-me.com/login/) with your username and password

2.  Click Setup (Konfiguration)

3.  Click the If/then actions (Wenn /Dann-Aktionen) tile

4.  Click the + symbol to create a new action, or click an existing one to edit it.


## Requirements for working if/then actions:

1.  At least one if event must be defined, as this triggers the action. If several if events have been defined, they can be linked with AND and OR operators.

2.  At least one then action must be defined (except for conditions for tariffs). If several then actions have been defined, all of them are executed simultaneously as soon as the if condition(s) have been met.

3.  A name for this action


## If events

The following if events (triggers) are available:

![Measured value greater / less than](/img/konfiguration-wenndann-aktionen/02_EN.png)

Measured value greater/less than (Messwert grösser/kleiner)

- Define which energy meter is to be monitored.

    Entire folders can also be selected; in that case, the average value of all meters in this folder is monitored. You can use any energy meter that is connected to the cloud. This means gas, heat or water meters (gateway) in addition to electricity meters. 


The test value always refers to the main attribute. 

- For electricity meters, the 3-phase power in W or kW.

- For heat or cooling meters, W or kW.

- For water meters and gas meters, m3/h.


Also specify how long the measured value must fall below or exceed the threshold in order to trigger the then action.

![If / Then Actions – Figure 3](/img/konfiguration-wenndann-aktionen/03.png)

![Date & time](/img/konfiguration-wenndann-aktionen/04.png)

Date and time (Datum und Uhrzeit)

You can define individual events or time spans as an if event. 

A distinction is made between the following variants:

- Individual events

- Time span events


Individual events:

Individual events are always executed at a specific point in time. If this was not possible at that time for technical reasons (e.g. no internet), the command is only repeated the next time the condition occurs. This variant is suitable if other sources are meant to change the affected switching state in the meantime.

Time span events:

Time span events are checked and repeated every 5 minutes within the defined time span. The switching state would be changed as soon as the technical problems were resolved, but this prevents external intervention in the controlled switching states.

![If / Then Actions – Figure 5](/img/konfiguration-wenndann-aktionen/05.png)

![No connection](/img/konfiguration-wenndann-aktionen/06.png)

No connection (Keine Verbindung)

An if event can be defined for meters disconnected from the cloud. The following settings must be made:

- Which meter / folder is to be monitored

- How long the connection must be interrupted, in minutes


Tip: If a folder is selected, all meters below it in the hierarchy are monitored.

Note: 

This if action is executed only once. This command is only executed again after all meters (folders) affected by this alarm have been back online.
(in the event of an alarm, therefore briefly check all meters for their current connection)

![Meter standstill](/img/konfiguration-wenndann-aktionen/07.png)

Meter standstill (Zählerstillstand)

An if event can be defined for a meter standstill. The following settings must be made:

- Which meter is to be monitored

- How long the meter standstill must last before the condition is met.


Note: 

Use more than one day (1440 minutes) as the time unit here, or at least twice the longest meter reading interval.

![Switching states](/img/konfiguration-wenndann-aktionen/08.png)

Switching states (Schaltzustände)

Instead of monitoring the power of a meter, the switching state can also be monitored. The following settings must be made:

- Which meter is to be monitored

- Where exactly the switching state is to be monitored (output or input)

    - Phases (only 3-Phase Meter 32A and Plug)

    - [Potential-free output](/schnittstellen/ein-und-ausgaenge)

    - [Digital input](/schnittstellen/ein-und-ausgaenge)

- In which state the then action is to be triggered: "On" (Ein), "Off" (Aus) or when a state changes.

- Minimum time: how long the meter must be in this state before the condition for the then action is met.


![Current greater / less than](/img/konfiguration-wenndann-aktionen/09.png)

The function Currents greater / less than (Ströme grösser / kleiner) enables loads to be controlled in order to avoid overload situations at reference points. 

Specifically, it can serve as a trigger for a Pico control (Pico Regelung).

The function automatically tracks the highest positive current of the device. 

Note: This also applies when the threshold "below" (unter) is selected.

Example 3-phase meter:

Phase 1: -5A
Phase 2: 3A
Phase 3: 7A

Resulting test current for the evaluation: 7A

Then the test threshold (Threshold) is defined, along with whether triggering occurs when it is exceeded or fallen below.

A minimum time can also be specified.

![If / Then Actions – Figure 10](/img/konfiguration-wenndann-aktionen/10.png)

## Then actions

As soon as the if events occur, the then actions are triggered.

The following then actions are available:

- Alarm

- Switch on/off

- Pico control (Pico Regelung) (dynamic load management for the EV charging stations and solar optimisation)


![Alarm](/img/konfiguration-wenndann-aktionen/11.png)

[Alarm](/konfiguration/wenndann-aktionen/alarme)

When the if events have occurred, an email is sent. The following settings must be made:

- Name of the alarm

- Subject: subject line of the alarm emails

- Message: text contained in the alarm email


Placeholders can be defined in the subject and in the message. AlarmnName and EventActionName are then replaced in the sent email by the entered "alarm name" or the "if-then event name" respectively.

![Switch on / off](/img/konfiguration-wenndann-aktionen/12.png)

Switch on/off (Ein- /Ausschalten)

When the if events occur, the selected device switches. Folders can also be selected; in that case, all switchable devices in this folder are switched accordingly.

Note: Meters only have switching states if these have also been enabled on the hardware.

The following settings must be made:

- Which meter or folder is to be switched

- How should it be switched?

    - On (Ein)

    - Off (Aus)

    - Toggle (Umschalten) (only smart-me Plug)


![If / Then Actions – Figure 13](/img/konfiguration-wenndann-aktionen/13.png)

## Examples: boiler control with IF/THEN

[Example boiler control](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung) 

## Examples: ZEV controls

### ZEV heat pump with SG-Ready control based on the balance measurement value

This configuration discusses the structural setup of a heat pump control depending on the balance measurement with SG-Ready function.

Goal: The heat pump should be controllable in four power levels via two electrical contacts (meter Telstar S0\_0 and S1).

SG-Ready or Smartgrid-Ready is a control logic that maps 4 states with two signals according to the following scheme:

Operating state 1: S0\_0 OFF and S1 OFF --> heat pump OFF (0W)
Operating state 2: S0\_0 OFF and S1 ON --> heat pump power level 1 (800W)
Operating state 3: S0\_0 ON and S1 OFF --> heat pump power level 2 (2800W)
Operating state 4: S0\_0 ON and S1 ON --> heat pump power level 3 (5800W)

To carry out such a configuration successfully, a so-called state machine is required.
For 4 power levels, we therefore need one action each to switch from one level to the next and to return again.

Switching takes place in the power levels:

Level 0--> 1: surplus of >800W
Level 1--> 2: surplus of >2000W
Level 2--> 3: surplus of >3000W

Level 3 -->2: consumption of >500W
Level 2 -->1: consumption of >500W
Level 1-->0: consumption of >200W

At each level, the if statement checks which level we are in and at the same time also checks the balance value.
In the then action, we specify which level must be switched to if all the if actions apply.

Important: Switching must not take place immediately and should be set to approx. 5 minutes at each level using the measured value minimum time.

![If / Then Actions – Figure 14](/img/konfiguration-wenndann-aktionen/14.png)

![If / Then Actions – Figure 15](/img/konfiguration-wenndann-aktionen/15.png)

![If / Then Actions – Figure 16](/img/konfiguration-wenndann-aktionen/16.png)

Action 1: 1\_Stufe 0 --> 1 ON

![If / Then Actions – Figure 17](/img/konfiguration-wenndann-aktionen/17.png)

Action 2: 1\_Stufe 1 --> 2 ON

![If / Then Actions – Figure 18](/img/konfiguration-wenndann-aktionen/18.png)

Action 3: 1\_Stufe 2 --> 3 ON

![If / Then Actions – Figure 19](/img/konfiguration-wenndann-aktionen/19.png)

2\_Stufe 3 --> 2 OFF

![If / Then Actions – Figure 20](/img/konfiguration-wenndann-aktionen/20.png)

2\_Stufe 2--> 1 OFF

![If / Then Actions – Figure 21](/img/konfiguration-wenndann-aktionen/21.png)

2\_Stufe 1 --> 0 OFF

![If / Then Actions – Figure 22](/img/konfiguration-wenndann-aktionen/22.png)

### ZEV heat pump with SG-Ready control based on the balance measurement value

This configuration discusses the structural setup of a heat pump control depending on the balance measurement with SG-Ready function.

Goal: The heat pump should be controllable in four power levels via two electrical contacts (meter Telstar S0\_0 and S1).

SG-Ready or Smartgrid-Ready is a control logic that maps 4 states with two signals according to the following scheme:

Operating state 1: S0\_0 OFF and S1 OFF --> heat pump OFF (0W)
Operating state 2: S0\_0 OFF and S1 ON --> heat pump power level 1 (800W)
Operating state 3: S0\_0 ON and S1 OFF --> heat pump power level 2 (2800W)
Operating state 4: S0\_0 ON and S1 ON --> heat pump power level 3 (5800W)

To carry out such a configuration successfully, a so-called state machine is required.
For 4 power levels, we therefore need one action each to switch from one level to the next and to return again.

Switching takes place in the power levels:

Level 0--> 1: surplus of >800W
Level 1--> 2: surplus of >2000W
Level 2--> 3: surplus of >3000W

Level 3 -->2: consumption of >500W
Level 2 -->1: consumption of >500W
Level 1-->0: consumption of >200W

At each level, the if statement checks which level we are in and at the same time also checks the balance value.
In the then action, we then specify which level must be switched to if all the if actions apply.

Important: Switching must not take place immediately and should be set to approx. 5 minutes at each level using the measured value minimum time.

![If / Then Actions – Figure 23](/img/konfiguration-wenndann-aktionen/14.png)

![If / Then Actions – Figure 24](/img/konfiguration-wenndann-aktionen/15.png)

![If / Then Actions – Figure 25](/img/konfiguration-wenndann-aktionen/16.png)

Action 1: 1\_Stufe 0 --> 1 ON

![If / Then Actions – Figure 26](/img/konfiguration-wenndann-aktionen/17.png)

Action 2: 1\_Stufe 1 --> 2 ON

![If / Then Actions – Figure 27](/img/konfiguration-wenndann-aktionen/18.png)

Action 3: 1\_Stufe 2 --> 3 ON

![If / Then Actions – Figure 28](/img/konfiguration-wenndann-aktionen/19.png)

2\_Stufe 3 --> 2 OFF

![If / Then Actions – Figure 29](/img/konfiguration-wenndann-aktionen/20.png)

2\_Stufe 2--> 1 OFF

![If / Then Actions – Figure 30](/img/konfiguration-wenndann-aktionen/21.png)

2\_Stufe 1 --> 0 OFF

![If / Then Actions – Figure 31](/img/konfiguration-wenndann-aktionen/22.png)

[Define tariff times](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

[IF / THEN boiler control](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung)

[Define alarms](/konfiguration/wenndann-aktionen/alarme)
