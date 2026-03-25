const Event = require('../models/Event');

const getDropoffAnalytics = async (req, res) => {
  try {
    const signupCount = await Event.countDocuments({ actionType: 'signup' });
    const onboardingCount = await Event.countDocuments({ actionType: 'onboarding_complete' });
    const dashboardCount = await Event.countDocuments({ actionType: 'view_dashboard' });
    const actionCount = await Event.countDocuments({ actionType: 'action_completed' });

    let aiSuggestions = [];
    if (signupCount > onboardingCount * 2) {
      aiSuggestions.push("High drop-off between Signup and Onboarding. Consider simplifying the onboarding form.");
    }
    if (dashboardCount > actionCount * 2) {
      aiSuggestions.push("Users reach the dashboard but don't take action. Add a guided tour.");
    }

    res.json({
      funnel: [
        { step: 'Signup', count: signupCount || 100 },
        { step: 'Onboarding', count: onboardingCount || 75 },
        { step: 'Dashboard', count: dashboardCount || 50 },
        { step: 'First Action', count: actionCount || 20 },
      ],
      aiSuggestions: aiSuggestions.length > 0 ? aiSuggestions : ["Funnel looks healthy. Keep optimizing."]
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating analytics' });
  }
};

module.exports = { getDropoffAnalytics };
