"""API schemas package."""

from app.schemas.ai import (  # noqa: F401
    AIRecipeGenerateRequest,
    AIRecipeGenerateResponse,
    AIRecipeCustomizeRequest,
    AITranslateRequest,
    AIHistoryItem,
    AIUsageOut,
    AIQuotaOut,
)
from app.schemas.business import (  # noqa: F401
    BusinessProfileCreate,
    BusinessProfileOut,
    BusinessProfileUpdate,
    RestaurantProfileOut,
    VerificationRequestCreate,
    VerificationRequestOut,
)
from app.schemas.common import (  # noqa: F401
    ErrorResponse,
    MessageResponse,
    PaginatedResponse,
    Pagination,
)
from app.schemas.consultation import (  # noqa: F401
    AppointmentCreate,
    AppointmentOut,
    AvailabilitySlotCreate,
    AvailabilitySlotOut,
    ConsultationRequestCreate,
    ConsultationRequestOut,
    ConsentRecordCreate,
    ConsentRecordOut,
)
from app.schemas.meal import (  # noqa: F401
    GroceryListCreate,
    GroceryListItemCreate,
    GroceryListItemOut,
    GroceryListOut,
    GroceryListUpdate,
    MealPlanCreate,
    MealPlanItemCreate,
    MealPlanItemOut,
    MealPlanOut,
    MealPlanUpdate,
    PantryItemCreate,
    PantryItemOut,
)
from app.schemas.platform import (  # noqa: F401
    AdminStatsOut,
    AdminUserOut,
    NotificationMarkRead,
    NotificationOut,
)
from app.schemas.recipe import (  # noqa: F401
    RecipeCollectionCreate,
    RecipeCollectionOut,
    RecipeCreate,
    RecipeIngredientCreate,
    RecipeIngredientOut,
    RecipeOut,
    RecipeReviewCreate,
    RecipeReviewOut,
    RecipeStepCreate,
    RecipeStepOut,
    RecipeUpdate,
)
from app.schemas.ranking import (  # noqa: F401
    HiddenGemOut,
    RankingCreate,
    RankingEntryOut,
    RankingOut,
    RankingVoteCreate,
)
from app.schemas.restaurant import (  # noqa: F401
    MenuCreate,
    MenuItemCreate,
    MenuItemOut,
    MenuOut,
    RestaurantOfferOut,
    RestaurantReviewCreate,
    RestaurantReviewOut,
)
from app.schemas.social import (  # noqa: F401
    CommentCreate,
    CommentOut,
    FollowCreate,
    FollowOut,
    LikeCreate,
    LikeOut,
    PostCreate,
    PostOut,
    ReelCreate,
    ReelOut,
    SaveCreate,
    SaveOut,
)
from app.schemas.subscription import (  # noqa: F401
    EntitlementCheck,
    PaymentOut,
    SubscriptionCheckoutRequest,
    SubscriptionCheckoutResponse,
    SubscriptionOut,
    SubscriptionPlanOut,
)
from app.schemas.user import (  # noqa: F401
    EmailVerifyRequest,
    ForgotPasswordRequest,
    PermissionOut,
    ResetPasswordRequest,
    RoleOut,
    Token,
    TokenRefresh,
    UserLogin,
    UserOut,
    UserProfileOut,
    UserProfileUpdate,
    UserRegister,
)
