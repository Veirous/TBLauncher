using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace TLauncher.Models
{
    public class StoredAccount
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = "";

        [JsonPropertyName("username")]
        public string Username { get; set; } = "";

        [JsonPropertyName("uuid")]
        public string Uuid { get; set; } = "";

        [JsonPropertyName("account_type")]
        public string AccountType { get; set; } = "offline";

        [JsonPropertyName("is_active")]
        public bool IsActive { get; set; }

        [JsonPropertyName("skin_variant")]
        public string SkinVariant { get; set; } = "classic";

        [JsonPropertyName("local_skin_data")]
        public string? LocalSkinData { get; set; }

        [JsonPropertyName("access_token")]
        public string? AccessToken { get; set; }

        [JsonPropertyName("refresh_token")]
        public string? RefreshToken { get; set; }

        [JsonPropertyName("xuid")]
        public string? Xuid { get; set; }

        public PublicAccount ToPublic() => new()
        {
            Id = Id,
            Username = Username,
            Uuid = Uuid,
            AccountType = AccountType,
            IsActive = IsActive,
            SkinVariant = SkinVariant,
            LocalSkinData = LocalSkinData
        };
    }

    public class PublicAccount
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = "";

        [JsonPropertyName("username")]
        public string Username { get; set; } = "";

        [JsonPropertyName("uuid")]
        public string Uuid { get; set; } = "";

        [JsonPropertyName("account_type")]
        public string AccountType { get; set; } = "offline";

        [JsonPropertyName("is_active")]
        public bool IsActive { get; set; }

        [JsonPropertyName("skin_variant")]
        public string SkinVariant { get; set; } = "classic";

        [JsonPropertyName("local_skin_data")]
        public string? LocalSkinData { get; set; }
    }

    public class AccountsResponse
    {
        [JsonPropertyName("accounts")]
        public List<PublicAccount> Accounts { get; set; } = new();

        [JsonPropertyName("has_verified_owner")]
        public bool HasVerifiedOwner { get; set; }
    }

    public class DeviceCodeChallenge
    {
        [JsonPropertyName("user_code")]
        public string UserCode { get; set; } = "";

        [JsonPropertyName("verification_uri")]
        public string VerificationUri { get; set; } = "";

        [JsonPropertyName("message")]
        public string Message { get; set; } = "";

        [JsonPropertyName("expires_in")]
        public int ExpiresIn { get; set; } = 900;
    }

    public class SkinDataResponse
    {
        [JsonPropertyName("data_uri")]
        public string? DataUri { get; set; }
    }
}
