char	*ft_strncpy(char *dest, char *src, unsigned int n)
{
	char			*buffer;
	unsigned int	start;

	start = 0;
	buffer = dest;
	while (start < n)
	{
		if (*src == '\0')
			*buffer = '\0';
		else
		{
			*buffer = *src;
			src++;
		}
		buffer++;
		start++;
	}
	return (dest);
}
