import {useEffect, useState} from 'react'
import './App.css'
import {ScheduleXCalendar, useCalendarApp} from "@schedule-x/react";
import { v4 as uuidv4 } from 'uuid';
import { createDailyView, createHourlyView, createConfig } from '@sx-premium/resource-scheduler'

import '@schedule-x/theme-default/dist/index.css'
import '@sx-premium/resource-scheduler/index.css'
import {createEventsServicePlugin} from "@schedule-x/events-service";
import 'temporal-polyfill/global'

function App() {
  const eventsServicePlugin = useState(() => createEventsServicePlugin())[0];

  const resourceViewConfig = useState(() => {
    // 1. Create the base config
    const config = createConfig();

    // 2. Generate 100 resources
    const generatedResources = Array.from({ length: 100 }, (v, index) => {
      const i = index + 1; // To get 1-100
      return {
        label: 'Test ' + i,
        id: 'test' + i
      };
    });

    // 3. Assign the generated resources to the config
    config.resources.value = generatedResources;

    // 4. Return the fully configured object as the initial state
    return config;
  })[0];

  const hourlyView = useState(() => createHourlyView(resourceViewConfig))[0]
  const dailyView = useState(() => createDailyView(resourceViewConfig))[0]

  const calendar = useCalendarApp({
    views: [
      hourlyView,
      dailyView
    ],
    events: [
      {
        id: uuidv4(),
        title: 'Event 1',
        start: Temporal.ZonedDateTime.from('2024-05-11T04:00:00+09:00[Asia/Tokyo]'),
        end: Temporal.ZonedDateTime.from('2024-05-11T06:00:00+09:00[Asia/Tokyo]'),
        resourceId: 'test1'
      },
      {
        id: uuidv4(),
        title: 'Event 2',
        start: Temporal.ZonedDateTime.from('2024-05-11T01:00:00+09:00[Asia/Tokyo]'),
        end: Temporal.ZonedDateTime.from('2024-05-11T13:00:00+09:00[Asia/Tokyo]'),
        resourceId: 'test2'
      }
    ],
    selectedDate: Temporal.PlainDate.from('2024-05-11'),
    timezone: 'Asia/Tokyo',
    plugins: [
      eventsServicePlugin,
    ]
  })

  return (
    <div>
      <ScheduleXCalendar calendarApp={calendar} />
    </div>
  )
}

export default App