"""EpiCho data models package."""

from app.models.ai import (  # noqa: F401
    AIFeedback,
    AIGeneratedRecipe,
    AIRequest,
    AIUsageRecord,
    UserAllergy,
    UserDietaryPreference,
)
from app.models.article import Article, ArticleCategory, ArticleMedia  # noqa: F401
from app.models.business import (  # noqa: F401
    BusinessDocument,
    BusinessMember,
    BusinessProfile,
    BusinessVerification,
    ChefProfile,
    FoodBrandProfile,
    NutritionistProfile,
    RestaurantProfile,
)
from app.models.consultation import (  # noqa: F401
    Appointment,
    AvailabilitySlot,
    ConsentRecord,
    ConsultationRequest,
)
from app.models.creator import (  # noqa: F401
    CreatorAudienceInsight,
    CreatorCollaboration,
    CreatorContentCalendar,
    CreatorContentStats,
    CreatorPortfolio,
    ContentDraft,
)
from app.models.heritage import (  # noqa: F401
    HeritageMedia,
    HeritageRecipe,
    HeritageStory,
    HeritageVerification,
)
from app.models.meal import (  # noqa: F401
    GroceryList,
    GroceryListItem,
    MealPlan,
    MealPlanItem,
    PantryItem,
)
from app.models.platform import (  # noqa: F401
    AuditLog,
    ModerationAction,
    Notification,
    NotificationPreference,
    SystemSetting,
)
from app.models.recipe import (  # noqa: F401
    Recipe,
    RecipeCategory,
    RecipeCollection,
    RecipeIngredient,
    RecipeRemix,
    RecipeReview,
    RecipeStep,
    RecipeVersion,
)
from app.models.ranking import (  # noqa: F401
    HiddenGem,
    HiddenGemHistory,
    Ranking,
    RankingAudit,
    RankingEntry,
    RankingVote,
)
from app.models.restaurant_business import (  # noqa: F401
    Menu,
    MenuItem,
    RestaurantEvent,
    RestaurantOffer,
    RestaurantReview,
)
from app.models.social import (  # noqa: F401
    Comment,
    ContentHashtag,
    Follow,
    Hashtag,
    Like,
    Post,
    PostMedia,
    Reel,
    Report,
    Save,
    Share,
)
from app.models.subscription import (  # noqa: F401
    Invoice,
    Payment,
    PaymentWebhook,
    Subscription,
    SubscriptionEntitlement,
    SubscriptionPlan,
)
from app.models.user import (  # noqa: F401
    EmailVerificationToken,
    PasswordResetToken,
    Permission,
    Role,
    Session,
    User,
    UserProfile,
    VerificationRequest,
)
