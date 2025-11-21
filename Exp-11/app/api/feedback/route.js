import mongoose from 'mongoose'

const FeedbackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})

const Feedback = mongoose.models.Feedback || mongoose.model('Feedback', FeedbackSchema)

export async function GET() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/feedbackdb')
    const feedbacks = await Feedback.find().sort({ createdAt: -1 })
    return Response.json(feedbacks)
  } catch (error) {
    console.error('Error fetching feedbacks:', error)
    return Response.json({ error: 'Failed to fetch feedbacks' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const { name, comment } = await request.json()
    if (!name || !comment) {
      return Response.json({ error: 'Name and comment are required' }, { status: 400 })
    }
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/feedbackdb')
    const feedback = new Feedback({ name, comment })
    await feedback.save()
    return Response.json({ message: 'Feedback submitted successfully' })
  } catch (error) {
    console.error('Error saving feedback:', error)
    return Response.json({ error: 'Failed to submit feedback' }, { status: 500 })
  }
}