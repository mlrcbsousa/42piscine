#include "../driver.h"

int	ft_atoi(char *str);

int	main(int argc, char **argv)
{
	INPUTS(" ---+--+1234ab567", "42", "  \t\n\v\f\r -42", "+-+7", "abc", "", "- 5", "2147483647", "-2147483648", "12 34");
	for (int i = 0; i < n_in; i++)
	{
		show(in[i]);
		printf(" -> %d\n", ft_atoi(in[i]));
	}
	return (0);
}
