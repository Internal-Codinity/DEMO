import type { Request, Response } from "express"
import { Event } from "../models/event.model"

export class EventController {
  static async createEvent(req: Request, res: Response) {
    try {
      const eventData = {
        ...req.body,
        organizer: req.user.userId,
      }

      const event = new Event(eventData)
      await event.save()

      res.status(201).json({
        message: "Event created successfully",
        event,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllEvents(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, type, category, status, search, startDate, endDate } = req.query

      const filter: any = {}

      if (type) filter.type = type
      if (category) filter.category = category
      if (status) filter.status = status
      if (search) {
        filter.$or = [{ title: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
      }
      if (startDate && endDate) {
        filter.startDate = {
          $gte: new Date(startDate as string),
          $lte: new Date(endDate as string),
        }
      }

      const events = await Event.find(filter)
        .populate("organizer", "name avatar")
        .sort({ startDate: 1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Event.countDocuments(filter)

      res.json({
        events,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getEventById(req: Request, res: Response) {
    try {
      const event = await Event.findById(req.params.id)
        .populate("organizer", "name avatar bio")
        .populate("attendees", "name avatar")
        .populate("waitlist", "name avatar")

      if (!event) {
        return res.status(404).json({ message: "Event not found" })
      }

      res.json({ event })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateEvent(req: Request, res: Response) {
    try {
      const event = await Event.findById(req.params.id)

      if (!event) {
        return res.status(404).json({ message: "Event not found" })
      }

      // Check if user is the organizer
      if (event.organizer.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this event" })
      }

      const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })

      res.json({
        message: "Event updated successfully",
        event: updatedEvent,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteEvent(req: Request, res: Response) {
    try {
      const event = await Event.findById(req.params.id)

      if (!event) {
        return res.status(404).json({ message: "Event not found" })
      }

      // Check if user is the organizer
      if (event.organizer.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this event" })
      }

      await Event.findByIdAndDelete(req.params.id)

      res.json({ message: "Event deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async registerForEvent(req: Request, res: Response) {
    try {
      const event = await Event.findById(req.params.id)

      if (!event) {
        return res.status(404).json({ message: "Event not found" })
      }

      // Check if already registered
      if (event.attendees.includes(req.user.userId)) {
        return res.status(400).json({ message: "Already registered for this event" })
      }

      // Check capacity
      if (event.attendees.length >= event.capacity) {
        // Add to waitlist
        if (!event.waitlist.includes(req.user.userId)) {
          event.waitlist.push(req.user.userId)
          await event.save()
          return res.json({ message: "Added to waitlist" })
        } else {
          return res.status(400).json({ message: "Already on waitlist" })
        }
      }

      // Add to attendees
      event.attendees.push(req.user.userId)
      await event.save()

      res.json({ message: "Successfully registered for event" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async unregisterFromEvent(req: Request, res: Response) {
    try {
      const event = await Event.findById(req.params.id)

      if (!event) {
        return res.status(404).json({ message: "Event not found" })
      }

      // Remove from attendees
      event.attendees = event.attendees.filter((attendee) => attendee.toString() !== req.user.userId)

      // Move someone from waitlist to attendees if there's space
      if (event.waitlist.length > 0) {
        const nextAttendee = event.waitlist.shift()
        event.attendees.push(nextAttendee)
      }

      await event.save()

      res.json({ message: "Successfully unregistered from event" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}
