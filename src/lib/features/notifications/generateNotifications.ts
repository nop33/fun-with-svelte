import { v4 as uuidv4 } from 'uuid'
import { loremIpsum } from 'lorem-ipsum'
import type { Notification } from './notification'

const generateNotifications = (length: number = 10): Notification[] => {
	return Array.from({ length }, (_, index) => {
		const date = new Date()
		date.setDate(date.getDate() + index)

		return {
			id: uuidv4(),
			title: loremIpsum({
				count: 1,
				format: 'plain',
				sentenceLowerBound: 5,
				sentenceUpperBound: 10
			}),
			body: loremIpsum({
				count: 1,
				sentenceLowerBound: 20,
				sentenceUpperBound: 30
			}),
			date: date.getTime()
		}
	})
}

export default generateNotifications
