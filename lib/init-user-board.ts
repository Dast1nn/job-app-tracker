import { DEFAULT_COLUMN_NAMES } from './constants'
import connectDB from './db'
import { Board, Column } from './models'

export async function initUserBoard(userId: string) {
	try {
		await connectDB()
		//check if user already has a board
		const existingBoard = await Board.findOne({ userId, name: 'Job Hunt' })
		if (existingBoard) {
			return existingBoard
		}
		//create default board and columns for new user
		const board = await Board.create({
			name: 'Job Hunt',
			userId,
			columns: [],
		})
		const columns = await Promise.all(
			DEFAULT_COLUMN_NAMES.map(col =>
				Column.create({
					name: col.name,
					order: col.order,
					boardId: board._id,
					jobApplications: [],
				}),
			),
		)
		board.columns = columns.map(column => column._id)
		await board.save()

		return board
	} catch (error) {
		throw new Error(
			'Failed to initialize user board: ' + (error as Error).message,
		)
	}
}
function col(
	value: { name: string; order: number },
	index: number,
	array: { name: string; order: number }[],
): unknown {
	throw new Error('Function not implemented.')
}
